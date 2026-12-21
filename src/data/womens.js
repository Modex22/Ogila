import { formatNaira } from "../utils/currency.js";

export const womenCategories = [
  "DRESSES",
  "SKIRTS",
  "TOPS",
  "PANTS",
  "SHORTS",
  "SETS",
  "JUMPSUITS",
];

const items = [
  ["black-dress-with-mesh-top", "Black dress with mesh top", 5000, "DRESSES", "Black"],
  ["boohoo-dress", "Boohoo dress", 5000, "DRESSES"],
  ["jaded-london-dress", "Jaded London dress", 20000, "DRESSES"],
  ["leather-runched-dress", "Leather runched dress", 15000, "DRESSES"],
  ["metallic-dress", "Metallic dress", 8000, "DRESSES"],
  ["black-cargo-skirt", "Black cargo skirt", 8000, "SKIRTS", "Black"],
  ["h-m-cut-out-skirt", "H&M cut out skirt", 8000, "SKIRTS"],
  ["leather-maxi-skirt", "Leather maxi skirt", 8000, "SKIRTS"],
  ["shein-drawstring-skirt", "SHEIN drawstring skirt", 5000, "SKIRTS"],
  ["brown-crop-top", "Brown crop top", 5000, "TOPS", "Brown"],
  ["luxe-2-kill-corset", "Luxe 2 kill corset", 10000, "TOPS"],
  ["corporate-pants", "Corporate pants", 5000, "PANTS"],
  ["fashionova-lace-up-jeans", "Fashionova lace up jeans", 10000, "PANTS"],
  ["ripped-shorts", "Ripped shorts", 5000, "SHORTS"],
  ["mars-the-label-2pcs-set", "Mars the label 2pcs set", 15000, "SETS"],
  ["buckle-jump-suit", "Buckle jump suit", 5000, "JUMPSUITS"],
];

export const womenProducts = items.map(([id, name, priceAmount, category, color]) => ({
  id: `ogila-${id}`,
  href: `/products/ogila-${id}`,
  name,
  text: `${name} ${formatNaira(priceAmount)}`,
  price: formatNaira(priceAmount),
  priceAmount,
  category,
  color,
  images: [`/assets/women/${id}.jpg`],
  gender: "womens",
}));

export function getWomenCategory(value) {
  const normalized = value.toLowerCase().trim();
  if (!normalized) return undefined;
  return womenCategories.find((category) =>
    category.toLowerCase() === normalized ||
    category.toLowerCase().startsWith(normalized),
  );
}
