import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [{ title: "Log in — Stepfield" }],
  }),
  component: () => null,
});
