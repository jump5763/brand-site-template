import type { ReviewsAsymmetricSection } from "@/site-schema/generated/types";
import ReviewsView, { type ReviewsProps } from "./view";

export const toProps = (section: ReviewsAsymmetricSection): ReviewsProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  items: section.content.items,
});

export default {
  id: "reviews.asymmetric",
  type: "reviews",
  variant: "asymmetric",
  toProps,
  render: (section: ReviewsAsymmetricSection) => (
    <ReviewsView {...toProps(section)} />
  ),
} as const;
