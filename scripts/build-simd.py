"""
Builds the files behind /simd-postcode-checker from the official SIMD downloads.

    uv run --with openpyxl scripts/build-simd.py <folder> [edition]

<folder> must hold:
    dz.xlsx      SIMD data zone lookup          (gov.scot, "data zone look up")
    pc.xlsx      SIMD postcode lookup           (gov.scot, "postcode look up")
    ind.xlsx     SIMD indicator data            (gov.scot, "indicator data")
    zones.json   data zone boundaries as TopoJSON in WGS84, made with:
        npx mapshaper SG_DataZone_Bdry_2011.shp -simplify dp interval=8 keep-shapes \
          -clean rewind -proj wgs84 -filter-fields DataZone,Name -o zones.json format=topojson quantization=300000
      (boundaries: https://maps.gov.scot/ATOM/shapefiles/SG_DataZoneBdry_2011.zip)

Writes public/data/simd/<edition>/:
    pc/G12.json        postcode ending -> data zone number, one file per first half
    zones/S12....json  scores, facts and neighbours for one council's zones
    shapes/S12....json boundaries for the same zones and any that touch them
    all.json           ranks for every zone, only loaded by the list checker

A data zone number is its code minus the first code in the edition, so
S01006506 is 0. When a new edition lands, run this with a new edition name and
change SIMD_EDITION in src/lib/simd.ts. New editions may rename columns; the
script stops with a KeyError rather than guessing.
"""
import json
import pathlib
import sys

import openpyxl

src = pathlib.Path(sys.argv[1])
edition = sys.argv[2] if len(sys.argv) > 2 else "2020v2"
out = pathlib.Path(__file__).resolve().parent.parent / "public/data/simd" / edition


def sheet(name, title):
    book = openpyxl.load_workbook(src / name, read_only=True, data_only=True)
    rows = book[title].iter_rows(values_only=True)
    head = next(rows)
    return [dict(zip(head, r)) for r in rows if r[0]]


def write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, separators=(",", ":"), ensure_ascii=False))


def num(value, places):
    """Numbers rounded for display; '*' (withheld by the source) becomes null."""
    if not isinstance(value, (int, float)):
        return None
    v = round(value, places)
    return int(v) if v == int(v) else v


lookup = sorted(sheet("dz.xlsx", "SIMD 2020v2 DZ lookup data"), key=lambda d: d["DZ"])
facts = {r["Data_Zone"]: r for r in sheet("ind.xlsx", "Data")}
postcodes = sheet("pc.xlsx", "All postcodes")
topo = json.loads((src / "zones.json").read_text())

base = int(lookup[0]["DZ"][1:])
number = {d["DZ"]: int(d["DZ"][1:]) - base for d in lookup}
assert list(number.values()) == list(range(len(lookup))), "zone codes are not one unbroken run"
council_of = {number[d["DZ"]]: d["LAcode"] for d in lookup}
by_council = {}
for d in lookup:
    by_council.setdefault(d["LAcode"], []).append(d)

# Shapes: every zone as a list of polygons, each a list of rings of arc numbers.
shapes, arc_users, name = {}, {}, {}
for g in next(iter(topo["objects"].values()))["geometries"]:
    n = number[g["properties"]["DataZone"]]
    polys = [g["arcs"]] if g["type"] == "Polygon" else g["arcs"]
    shapes[n] = polys
    # The lookup file cuts long names short and calls East Lothian areas "IZ01";
    # the boundary file has them all in full.
    name[n] = g["properties"]["Name"]
    for ring in (r for p in polys for r in p):
        for a in ring:
            arc_users.setdefault(a if a >= 0 else ~a, set()).add(n)
assert len(shapes) == len(lookup), "a zone has no boundary"
neighbours = {n: set() for n in shapes}
for users in arc_users.values():
    for n in users:
        neighbours[n] |= users - {n}

assert all(name.values()), "a zone has no name"
rank = {number[d["DZ"]]: d["SIMD2020v2_Rank"] for d in lookup}

for code, zones in by_council.items():
    rows, outside = [], {}
    for d in zones:
        n, f = number[d["DZ"]], facts[d["DZ"]]
        near = sorted(neighbours[n])
        for m in near:
            if council_of[m] != code:
                outside[m] = [name[m], rank[m]]
        rows.append([
            name[n], d["SIMD2020v2_Rank"],
            d["SIMD2020v2_Income_Domain_Rank"], d["SIMD2020_Employment_Domain_Rank"],
            d["SIMD2020_Health_Domain_Rank"], d["SIMD2020_Education_Domain_Rank"],
            d["SIMD2020_Access_Domain_Rank"], d["SIMD2020_Crime_Domain_Rank"],
            d["SIMD2020_Housing_Domain_Rank"], d["Population"],
            num(f["Income_rate"], 3), num(f["Employment_rate"], 3), num(f["EMERG"], 0),
            num(f["no_qualifications"], 0), num(f["drive_GP"], 1), num(f["PT_GP"], 1),
            num(f["crime_rate"], 0), num(f["overcrowded_rate"], 3), near,
        ])
    write(out / "zones" / f"{code}.json", {"start": number[zones[0]["DZ"]], "rows": rows, "outside": outside})

    wanted = [number[d["DZ"]] for d in zones] + sorted(outside)
    seen, arcs = {}, []

    def local(a):
        real = a if a >= 0 else ~a
        if real not in seen:
            seen[real] = len(arcs)
            arcs.append(topo["arcs"][real])
        return seen[real] if a >= 0 else ~seen[real]

    write(out / "shapes" / f"{code}.json", {
        "transform": topo["transform"],
        "zones": {n: [rank[n], [[[local(a) for a in r] for r in p] for p in shapes[n]]] for n in wanted},
        "arcs": arcs,
    })

files = {}
for p in postcodes:
    first, second = p["Postcode"].split()
    files.setdefault(first, {})[second] = number[p["DZ"]]
for first, ends in files.items():
    write(out / "pc" / f"{first}.json", ends)

write(out / "all.json", [
    [name[number[d["DZ"]]], d["SIMD2020v2_Rank"], d["SIMD2020v2_Income_Domain_Rank"], d["SIMD2020_Employment_Domain_Rank"],
     d["SIMD2020_Health_Domain_Rank"], d["SIMD2020_Education_Domain_Rank"], d["SIMD2020_Access_Domain_Rank"],
     d["SIMD2020_Crime_Domain_Rank"], d["SIMD2020_Housing_Domain_Rank"]] for d in lookup
])

print(f"{len(lookup)} zones, {len(postcodes)} postcodes, {len(files)} postcode files, {len(by_council)} councils")
print("Paste into src/lib/simd.ts if the councils changed:")
print(json.dumps([[number[z[0]["DZ"]], code] for code, z in by_council.items()]))
