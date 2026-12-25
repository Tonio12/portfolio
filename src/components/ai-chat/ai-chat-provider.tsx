"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import "./ai-chat-theme.css";

// The chat itself loads in the browser only, after the page has rendered.
const SiteChat = dynamic(() => import("./site-chat"), { ssr: false });

// The site key is public by design. It only works on this site's domain and
// on localhost, so it can sit in the code as the default.
const SITE_KEY =
  process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY ?? "tpk_jI6nJbaU8LoW1sURFCvdtwfC";

function createClient() {
  return new AiConnect({
    siteKey: SITE_KEY,
    signInCallback: "/aiconnect/callback",
  });
}

export function AiChatProvider({ children }: { children: ReactNode }) {
  // A lazy initializer builds one client for each page load.
  const [client] = useState(createClient);
  return (
    <AiConnectProvider client={client}>
      {children}
      <SiteChat />
    </AiConnectProvider>
  );
}
