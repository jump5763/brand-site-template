type PricedItem = {
  price?: string;
  marketPrice?: boolean;
  variants?: readonly { label: string; price: string }[];
};

/** Printed-menu price line: variants stay on one line, market prices use the supplied label. */
export function formatMenuPrice(item: PricedItem): string {
  if (item.variants && item.variants.length > 0)
    return item.variants.map((variant) => `${variant.label} ${variant.price}`).join(" · ");
  if (item.marketPrice) return "Market price";
  return item.price ?? "";
}
