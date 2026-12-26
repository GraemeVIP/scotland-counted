import { initBotId } from "botid/client/core";

if (window.location.origin === "https://scotlandcounted.org.uk") {
  initBotId({ protect: [{ path: "/api/count-interest", method: "POST" }, { path: "/api/guide-logo", method: "POST" }] });
}
