"use client";

import { AiChatPopup } from "@tensorpass/aiconnect-react";
import { assistantSuggestions, assistantSystemPrompt } from "@/lib/assistant";

// A chat about the work on this site. The answer runs on the visitor's own
// AI account, so the site holds no provider key and pays nothing per answer.
export default function SiteChat() {
  return (
    <AiChatPopup
      system={assistantSystemPrompt}
      title="Ask about my work"
      intro="Ask anything about the projects and experience on this site. Answers run on your own AI account."
      placeholder="Ask about a project or a skill"
      suggestions={assistantSuggestions}
      launcherLabel="Ask about my work"
    />
  );
}
