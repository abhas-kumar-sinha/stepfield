import { createFileRoute } from "@tanstack/react-router";
import { AuthSplitForm } from "~/components/auth-split-shell";

export const Route = createFileRoute("/sign-in")({
  component: SignInPage,
});

function SignInPage() {
  return <AuthSplitForm initialMode="signin" />;
}
