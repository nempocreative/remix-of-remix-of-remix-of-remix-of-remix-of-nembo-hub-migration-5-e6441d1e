import { createFileRoute, redirect } from "@tanstack/react-router";

// `/preview` has no page of its own: send visitors to the digital services
// chooser, where every example (Link Bio, Menu Digital, Menu PDF) is listed.
export const Route = createFileRoute("/preview/")({
  beforeLoad: () => {
    throw redirect({ to: "/$", params: { _splat: "digital-services" }, replace: true });
  },
});
