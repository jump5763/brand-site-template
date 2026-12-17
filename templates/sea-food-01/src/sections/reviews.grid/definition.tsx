import type { ReviewsGridSection } from "@/site-schema/generated/types";
import ReviewsView, { type ReviewsProps } from "./view";

export const toProps = (section: ReviewsGridSection): ReviewsProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  note: section.content.note,
  items: section.content.items,
});

export default {
  id: "reviews.grid",
  type: "reviews",
  variant: "grid",
  toProps,
  render: (section: ReviewsGridSection) => <ReviewsView {...toProps(section)} />,
} as const;
