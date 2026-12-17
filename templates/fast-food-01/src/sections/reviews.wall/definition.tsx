import type { ReviewsWallSection } from "@/site-schema/generated/types";
import ReviewsWallView, { type ReviewsWallProps } from "./view";

export const toProps = (section: ReviewsWallSection): ReviewsWallProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  note: section.content.note,
  reviews: section.content.reviews,
});

export default {
  id: "reviews.wall",
  type: "reviews",
  variant: "wall",
  toProps,
  render: (section: ReviewsWallSection) => (
    <ReviewsWallView {...toProps(section)} />
  ),
} as const;
