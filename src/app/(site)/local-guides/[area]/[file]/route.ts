import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { editions, layout, localAreas, schoolCalendar } from "@/lib/guides/layout";
import { renderGuide } from "@/lib/guides/pdf";

export const runtime="nodejs";

export async function GET(_request:Request,{params}:{params:Promise<{area:string;file:string}>}) {
  const {area,file}=await params;
  const profile=localAreas.find(row=>row.slug===area);
  if (!profile) return new Response(null,{status:404});
  const headers={
    "Cache-Control":"public, max-age=3600, s-maxage=86400",
    "X-Robots-Tag":"noindex",
    "Content-Disposition":'inline; filename="'+area+'-'+(file==="family.ics"?"school-dates.ics":"guide.pdf")+'"',
  };
  if(file==="family.ics") return new Response(schoolCalendar(profile),{headers:{...headers,"Content-Type":"text/calendar; charset=utf-8"}});
  const key=editions.find(kind=>file===kind+".pdf");
  if(!key)return new Response(null,{status:404});
  const logo=await readFile(join(process.cwd(),"public","brand","logo-on-light.png"));
  const data=await renderGuide(layout(area,key),logo);
  return new Response(new Uint8Array(data),{headers:{...headers,"Content-Type":"application/pdf","Content-Disposition":'inline; filename="'+area+'-'+file+'"'}});
}
