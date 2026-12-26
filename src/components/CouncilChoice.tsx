"use client";

type Props = {
  councils: readonly {slug:string;name:string}[];
  value?: string;
  label: string;
  onChoose: (slug:string) => void;
};

export function CouncilChoice({councils,value,label,onChoose}:Props) {
  const name = (slug:string,text:string) => slug==="na-h-eileanan-siar" ? "Na h-Eileanan Siar (Western Isles)" : text;
  const active=councils.find(c=>c.slug===value);
  return <span className="council-choice">
    <span aria-hidden="true">{active ? name(active.slug,active.name) : "Choose your council"}</span>
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 5 5 5-5"/></svg>
    <select aria-label={label} value={value??""} onChange={event=>{if(event.target.value)onChoose(event.target.value)}}>
      {!value && <option value="">Choose your council</option>}
      {councils.map(c=><option key={c.slug} value={c.slug}>{name(c.slug,c.name)}</option>)}
    </select>
  </span>;
}
