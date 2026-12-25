import type { Metadata } from "next";
import { SignInReturn } from "./sign-in-return";

// The sign in window returns here. The page stays empty so the window does
// not load the whole site.
export const metadata: Metadata = {
  title: "Signing in",
  robots: { index: false, follow: false },
};

export default function SignInCallbackPage() {
  return <SignInReturn />;
}
