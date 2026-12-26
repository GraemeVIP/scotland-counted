// Links use the browser's click event. A menu form or search result can also
// change pages directly, without a link or an unload event.
export const pageChange = "sc:before-page-change";
export function pushPage(
  router: { push: (path: string) => void },
  path: string,
) {
  const change = new CustomEvent(pageChange, {
    detail: path,
    cancelable: true,
  });
  if (window.dispatchEvent(change)) router.push(path);
}
