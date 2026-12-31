// Shared by the inline explainer and the rendered-page audit.
const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const normaliseTermText = (value: string) =>
  value.toLowerCase().replace(/[’‘]/g, "'").replace(/[\s‑–-]+/g, " ").replace(/\bre determination/g, "redetermination").trim();
export const termPatternSource = (value: string) =>
  escapeRegex(normaliseTermText(value)).replace(/'/g, "['’‘]").replace(/ /g, "[\\s‑–-]+").replace(/\bredetermination/g, "re[\\s‑–-]?determination");

export function matchCase(id: string, term: string, text: string) {
  if (id === "ward" && /^[A-Z]/.test(text)) return false;
  return !/^[A-Z0-9]{2,6}$/.test(term) || text === text.toUpperCase();
}
