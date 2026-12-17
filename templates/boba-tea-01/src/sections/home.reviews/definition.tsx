import type { HomeReviewsSection } from "@/site-schema/generated/types";
import HomeReviewsView, { type HomeReviewsProps } from "./view";

export const toProps = (section: HomeReviewsSection): HomeReviewsProps => ({
  id: section.id,
  title: section.content.title,
  description: section.content.description,
  reviews: section.content.reviews,
});

export default {
  id: "home.reviews",
  type: "home",
  variant: "reviews",
  toProps,
  render: (section: HomeReviewsSection) => <HomeReviewsView {...toProps(section)} />,
} as const;
