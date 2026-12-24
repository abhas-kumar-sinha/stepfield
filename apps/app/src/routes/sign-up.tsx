import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [{ title: "Create account — Stepfield" }],
  }),
  component: () => null,
});
