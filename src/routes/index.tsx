import { createFileRoute } from "@tanstack/react-router";

import DimensionsPage from "@/components/DimensionsPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dimensions — Spatial Re-Engineering" },
      {
        name: "description",
        content:
          "A spatial, animated landing page with parallax masonry, horizontal scroll, modular bento geometry, and archive cards.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <DimensionsPage />;
}
