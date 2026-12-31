// Only fixed action names and public guide options may cross this boundary.
// No cookie, run ID, page URL, calculator answers or form values.
export type ToolAction =
  | "advice_accepted" | "draft_started" | "draft_exported"
  | "benefits_started" | "benefits_completed"
  | "energy_started" | "energy_completed" | "energy_council_lookup";
export type GuideKind = "home" | "family" | "work" | "housing" | "charity" | "bins";
export type GuideFormat = "pdf" | "image" | "calendar" | "print" | "share" | "qr";
export type GuideAction = `guide/${GuideKind}/${string}/${GuideFormat}/${"logo" | "plain"}`;

export function countTool(action: ToolAction | GuideAction) {
  // Never hold up a form submission, export or result if counting is unavailable.
  try {
    void fetch("/api/tool-count", {
      method: "POST", mode: "same-origin", credentials: "omit",
      referrerPolicy: "origin", keepalive: true, body: action,
    }).catch(() => {});
  } catch { /* The tool also works offline. */ }
}

export function countGuide(kind: GuideKind, council: string, format: GuideFormat, logo = false) {
  countTool(`guide/${kind}/${council}/${format}/${logo ? "logo" : "plain"}`);
}
