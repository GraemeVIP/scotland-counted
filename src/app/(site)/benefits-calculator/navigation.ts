// Plain keyboard activation counts as a primary click too.
export function linkAction(
  current: string,
  href: string,
  target: string,
  click: Pick<
    MouseEvent,
    | "defaultPrevented"
    | "button"
    | "metaKey"
    | "ctrlKey"
    | "shiftKey"
    | "altKey"
  >,
  download: boolean,
) {
  if (
    click.defaultPrevented ||
    click.button !== 0 ||
    click.metaKey ||
    click.ctrlKey ||
    click.shiftKey ||
    click.altKey ||
    download
  )
    return "pass";
  const dest = new URL(href, current);
  if (dest.protocol === "tel:" || dest.protocol === "mailto:") return "contact";
  if (target && !["_self", "_top", "_parent"].includes(target.toLowerCase()))
    return "pass";
  if (dest.protocol !== "https:" && dest.protocol !== "http:") return "pass";
  if (
    dest.href.includes("#") &&
    dest.href.split("#")[0] === current.split("#")[0]
  )
    return "pass";
  return "ask";
}
