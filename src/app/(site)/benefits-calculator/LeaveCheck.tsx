"use client";

import { useEffect, useRef } from "react";
import { pageChange } from "@/lib/pageNavigation";
import { linkAction } from "./navigation";
import s from "./calculator.module.css";

export default function LeaveCheck() {
  const dialog = useRef<HTMLDialogElement>(null);
  const destination = useRef("");
  const leaving = useRef(false);

  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (leaving.current) {
        leaving.current = false;
        return;
      }
      event.preventDefault();
      event.returnValue = true;
    }
    function ask(url: string, event: Event) {
      event.preventDefault();
      event.stopPropagation();
      destination.current = url;
      dialog.current?.showModal();
    }
    function follow(event: MouseEvent) {
      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const action = linkAction(
        location.href,
        link.href,
        link.target,
        event,
        link.hasAttribute("download"),
      );
      if (action === "contact") {
        // Keep the current document intact even in browsers which treat a
        // protocol handoff as navigation. No timer disables refresh protection.
        link.target = "_blank";
        link.relList.add("noopener", "noreferrer");
      } else if (action === "ask") {
        ask(link.href, event);
      }
    }
    function navigate(event: Event) {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string")
        return;
      const url = new URL(event.detail, location.href);
      if (
        url.origin === location.origin &&
        url.href.split("#")[0] !== location.href.split("#")[0]
      )
        ask(url.href, event);
    }
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", follow, true);
    window.addEventListener(pageChange, navigate);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", follow, true);
      window.removeEventListener(pageChange, navigate);
    };
  }, []);

  return (
    <dialog
      className={s.leave}
      ref={dialog}
      aria-labelledby="leave-heading"
      aria-describedby="leave-message"
      onKeyDown={(e) => e.stopPropagation()}
    >
      <h2 id="leave-heading">Leave this check?</h2>
      <p id="leave-message">
        Leaving will clear your answers. You can stay here or open the link in a
        new tab to keep them.
      </p>
      <button
        type="button"
        className={s.primary}
        onClick={() => dialog.current?.close()}
      >
        Keep my answers and stay
      </button>
      <button
        type="button"
        className={s.secondary}
        onClick={() => {
          window.open(destination.current, "_blank", "noopener,noreferrer");
          dialog.current?.close();
        }}
      >
        Open link in a new tab
      </button>
      <button
        type="button"
        className={s.leaveLink}
        onClick={() => {
          dialog.current?.close();
          leaving.current = true;
          window.location.assign(destination.current);
        }}
      >
        Leave and clear answers
      </button>
    </dialog>
  );
}
