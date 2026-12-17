import type { MenuCategoriesSection } from "@/site-schema/generated/types";
import MenuCategoriesView, { type MenuCategoriesProps } from "./view";

export const toProps = (section: MenuCategoriesSection): MenuCategoriesProps => ({
  id: section.id,
  navLabel: section.content.navLabel,
  categories: section.content.categories,
});

export default {
  id: "menu.categories",
  type: "menu",
  variant: "categories",
  toProps,
  render: (section: MenuCategoriesSection) => <MenuCategoriesView {...toProps(section)} />,
} as const;
