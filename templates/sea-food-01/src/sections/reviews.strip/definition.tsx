import type { ReviewsStripSection } from "@/site-schema/generated/types";
import StripView from "./view";

export default {
  id: "reviews.strip",
  type: "reviews",
  variant: "strip",
  render: (section: ReviewsStripSection) => (
    <StripView
      id={section.id}
      title={section.content.title}
      note={section.content.note}
      items={section.content.items}
    />
  ),
} as const;
