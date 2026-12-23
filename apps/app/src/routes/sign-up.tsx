import { createFileRoute } from "@tanstack/react-router";
import { AuthSplitForm } from "~/components/auth-split-shell";

export const Route = createFileRoute("/sign-up")({
  component: SignUpPage,
});

function SignUpPage() {
  return <AuthSplitForm initialMode="signup" />;
}
