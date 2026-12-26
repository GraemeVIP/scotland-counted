import { useId } from "react";
import styles from "./bins.module.css";

const paints = {
  blue: "#2386fa", green: "#0aaa75", burgundy: "#b32956", purple: "#9753e7",
  brown: "#af6736", black: "#263549", grey: "#75859a", red: "#ec4048",
  white: "#e6ecf6", orange: "#fa782c", neutral: "#6084a6",
};

function colour(name: string) {
  const key = name.toLowerCase().match(/grey|black|blue|green|brown|purple|burgundy|red|orange|white/)?.[0];
  return paints[key as keyof typeof paints] ?? paints.neutral;
}

// Shared lighting and mouldings keep the large graphic and the sorting key in sync.
export function BinIcon({ name, recycling = false }: { name: string; recycling?: boolean }) {
  const id = useId();
  const paint = colour(name);
  const body = /lid|sticker/i.test(name) ? "#374456" : paint;
  if (/box|caddy|food waste bin|container/i.test(name)) {
    const caddy = /caddy|food waste bin/i.test(name);
    return <svg viewBox="0 0 160 214" aria-hidden="true" fill={paint}>
      <ellipse cx="80" cy="177" rx="66" ry="10" fill="#020d24" opacity=".16"/>
      <g transform={caddy ? "translate(21 -82) scale(.75 1.48)" : undefined}>
        <path d="m9 100 139-9-10 66-31 22-88-8Z"/>
        <path d="m115 112 33-21-10 66-31 22Z" fill="#001639" opacity=".32"/>
        <path d="m26 120 6 43 62 6" fill="none" stroke="#fff" strokeWidth="5" opacity=".27"/>
        <path d="m4 94 32-15 119 8-1 12-39 17L5 107Z"/>
        <path d="m4 94 32-15 119 8-40 18Z" fill="white" opacity=".35"/>
        <path d="m20 93 20-10 97 6-23 11Z" fill={caddy ? paint : "#172a44"} opacity=".8"/>
        <path d="m41 112 40 4" stroke="#001739" strokeWidth="7" opacity=".35"/>
        {caddy && <path d="M24 104V72q0-8 8-8l90 6q8 0 8 8v27" fill="none" stroke="#465668" strokeWidth="7"/>}
      </g>
    </svg>;
  }
  if (/bags?|sack/i.test(name) && !/bin or/i.test(name)) {
    return <svg viewBox="0 0 160 214" aria-hidden="true">
      <ellipse cx="80" cy="181" rx="66" ry="10" fill="#020d24" opacity=".16"/>
      <path fill={paint} d="M68 60 45 30 111 36 91 60Q155 108 143 160Q137 184 107 178Q66 192 22 176Q-6 143 38 93Z"/>
      <path fill="#071737" opacity=".24" d="M88 63Q156 113 143 160Q137 184 107 178L74 183Q136 156 88 63"/>
      <path stroke="white" opacity=".39" strokeWidth="8" fill="none" strokeLinecap="round" d="M65 83Q27 122 33 149"/>
      <path d="m62 62 34-1" stroke="#24364d" strokeWidth="8" strokeLinecap="round"/>
    </svg>;
  }
  return <svg viewBox="0 0 160 214" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={id+"front"}>
        <stop stopColor="#fff" stopOpacity=".38"/><stop offset=".05" stopColor="#fff" stopOpacity=".09"/>
        <stop offset=".18" stopColor="#fff" stopOpacity=".2"/><stop offset=".75" stopColor="#061022" stopOpacity=".07"/>
        <stop offset=".96" stopColor="#021329" stopOpacity=".22"/><stop offset="1" stopColor="#fff" stopOpacity=".1"/>
      </linearGradient>
      <linearGradient id={id+"side"} x2=".8" y2="1">
        <stop stopColor="#020e2a" stopOpacity=".68"/><stop offset="1" stopColor="#08142c" stopOpacity=".25"/>
      </linearGradient>
      <linearGradient id={id+"rim"} x2="0" y2="1">
        <stop stopColor="white" stopOpacity=".5"/><stop offset=".25" stopColor="white" stopOpacity=".12"/>
        <stop offset="1" stopColor="#001338" stopOpacity=".25"/>
      </linearGradient>
    </defs>
    <ellipse cx="83" cy="199" rx="69" ry="10" fill="#020d24" opacity=".22"/>
    <g strokeLinejoin="round">
      <rect x="49" y="155" width="25" height="41" rx="12" fill="#101c2d"/>
      <path d="M16 43 145 36 134 173 104 197 34 190Q27 190 27 183Z" fill={body}/>
      <path d="M16 43 114 51 104 197 34 190Q27 190 27 183Z" fill={`url(#${id}front)`}/>
      <path d="M114 51 145 36 134 173 104 197Z" fill={`url(#${id}side)`}/>
      <path d="m116 63 21-10-7 101-20 12z" fill="#06122b" opacity=".19"/>
      <path d="m119 64-6 89m24-97-6 92" stroke="#fff" strokeOpacity=".12" strokeWidth="2"/>
      <path d="M27 63 35 174Q35 181 42 181L84 185M103 69 97 167" stroke="#fff" strokeOpacity=".22" strokeWidth="3" fill="none"/>
      <path d="m17 46 97 7 30-13-1 9-29 13-97-7Z" fill="#030c24" opacity=".35"/>
      <path d="M45 27V14Q45 9 50 9L133 13Q139 13 139 19V31" stroke={paint} strokeWidth="8" fill="none"/>
      <path d="M47 22V13Q47 7 52 7L132 11" stroke="#fff" strokeOpacity=".4" strokeWidth="2" fill="none"/>
      <path d="M8 36 43 18 143 22 151 29V42L113 58 8 50Z" fill={paint}/>
      <path d="M8 36 43 18 143 22 151 29 114 43Z" fill="white" opacity=".33"/>
      <path d="M8 36 114 43 113 58 8 50Z" fill={`url(#${id}rim)`}/>
      <path d="M114 43 151 29V42L113 58Z" fill="#061331" opacity=".36"/>
      <path d="M24 35 47 23 135 27 111 37Z" fill={paint}/>
      <path d="m27 34 20-10 86 4M11 37l101 7" stroke="white" strokeWidth="1.6" strokeOpacity=".52" fill="none"/>
      <path d="m38 36 2-8 34 2 3 9" fill={paint} stroke="#081633" strokeOpacity=".18" strokeWidth="2"/>
      <path d="m41 29 32 2" stroke="white" strokeOpacity=".58" strokeWidth="2"/>
      <ellipse cx="113" cy="183" rx="17" ry="23" fill="#0a1423"/>
      <ellipse cx="119" cy="183" rx="15" ry="22" fill="#22304a" stroke="#41516b" strokeWidth="2"/>
      <ellipse cx="119" cy="183" rx="9" ry="14" fill="#0d192e" stroke="#0a1220" strokeWidth="2"/>
      <ellipse cx="119" cy="183" rx="5" ry="8" fill="#93a6bb"/>
      <ellipse cx="120" cy="182" rx="3" ry="5" fill="#4b607b"/>
      {recycling && <g transform="translate(65 110) skewY(4)" fill="none" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" opacity=".94">
        {[0,120,240].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M-9-11-4-20Q0-27 4-20L13-5M3-8 13-5 16-15"/>)}
      </g>}
    </g>
  </svg>;
}

export function BinArtwork({ bins }: { bins: [string,string][] }) {
  const wheelies = bins.filter(([name])=>!/(box|bags?|caddy|sticker|sack)/i.test(name));
  const choices = wheelies.length >= 3 ? wheelies : bins;
  const centre = choices.find(([,items])=>/^(paper|plastic|mixed recycling|clean paper|cardboard)/i.test(items)) ?? choices[0];
  const [front, left, right] = [centre, ...choices.filter(bin=>bin!==centre)].map(([name])=>name);
  return <div className={styles.artwork} aria-hidden="true">
    <svg className={styles.orbit} viewBox="0 0 500 360" fill="none">
      <circle cx="258" cy="188" r="163" fill="#76d2ff" fillOpacity=".085" stroke="#bce4ff" strokeOpacity=".22"/>
      <circle cx="258" cy="188" r="190" stroke="#bce4ff" strokeOpacity=".22" strokeDasharray="3 8"/>
      <path d="M18 254C-8 160 457 41 482 124C509 221 49 327 18 254Z" stroke="#96d7ff" strokeOpacity=".42" strokeWidth="1.5"/>
      <g fill="#c6f3ff"><circle cx="67" cy="190" r="4"/><circle cx="415" cy="102" r="5"/>
        <path d="M94 72q1 14 14 15-13 1-14 15-1-14-14-15 13-1 14-15M439 239q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11"/>
      </g>
    </svg>
    <div className={styles.leftBin}><BinIcon name={left}/></div>
    <div className={styles.rightBin}><BinIcon name={right}/></div>
    <div className={styles.frontBin}><BinIcon name={front} recycling={!/^(general|non-recyclable)/i.test(centre[1])}/></div>
  </div>;
}
