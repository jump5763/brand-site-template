import type { FaqIntroSection } from "@/site-schema/generated/types";
import { resolveMedia } from "@/site-schema/runtime/resolve-media";
import FaqIntroView, { type FaqIntroProps } from "./view";

export const toProps = (section: FaqIntroSection): FaqIntroProps => ({
  id: section.id,
  title: section.content.title,
  intro: section.content.intro,
  media: resolveMedia(section.content.media),
});

export default {
  id: "faq.intro",
  type: "faq",
  variant: "intro",
  toProps,
  render: (section: FaqIntroSection) => <FaqIntroView {...toProps(section)} />,
} as const;
