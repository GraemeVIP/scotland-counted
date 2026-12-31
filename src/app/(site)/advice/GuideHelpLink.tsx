"use client";

import { useEffect, useState } from "react";
import Link from "@/components/IntentLink";

// Pass only the public guide title through the current tab's navigation.
// No form data, topic in the URL, analytics payload or browser storage.
let pendingTopic: string | undefined;

export default function GuideHelpLink({ topic }: { topic: string }) {
  return (
    <Link className="btn btn-primary" href="/advice#question" onNavigate={() => { pendingTopic = topic; }}>
      Ask for free help →
    </Link>
  );
}

export function useGuideTopic() {
  const [topic] = useState(() => pendingTopic);
  useEffect(() => { pendingTopic = undefined; }, []);
  return topic;
}
