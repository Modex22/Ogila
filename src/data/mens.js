import { formatNaira } from "../utils/currency.js";

export const menCategories = [
  "HOODIES",
  "SHIRTS",
  "TEES",
  "SHORTS",
  "TANKS",
];

const items = [
  ["black-hoodie", "Black hoodie", 5000, "HOODIES", "Black"],
  ["black-shirt", "Black shirt", 8000, "SHIRTS", "Black"],
  ["boohoo-man-shorts", "Boohoo man shorts", 5000, "SHORTS"],
  ["le-mac-shirt", "Le Mac shirt", 8000, "SHIRTS"],
  ["orchard-shirt-alt", "Orchard shirt", 5000, "SHIRTS"],
  ["orchard-shirt", "Orchard shirt", 5000, "SHIRTS"],
  ["sky-high-shirt", "Sky high shirt", 5000, "SHIRTS", "Blue"],
  ["tank-top", "Tank top", 4000, "TANKS"],
  ["white-tshirt", "White tshirt", 5000, "TEES", "White"],
];

export const menProducts = items.map(([id, name, priceAmount, category, color]) => ({
  id: `ogila-men-${id}`,
  href: `/products/ogila-men-${id}`,
  name,
  text: `${name} ${formatNaira(priceAmount)}`,
  price: formatNaira(priceAmount),
  priceAmount,
  category,
  color,
  images: [`/assets/men/${id}.jpg`],
  gender: "mens",
}));
