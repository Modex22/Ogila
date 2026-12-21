import { formatNaira } from "../utils/currency.js";

export const bagCategories = ["HOBO BAGS", "TOTE BAGS", "POUCHES"];

const items = [
  ["ogila-green-bag", "OGILA Green Bag", 30000, "HOBO BAGS", "Green", 4, [2, 1, 3, 4]],
  ["ogila-hobo-green-bag", "Ogila Hobo Bag in Green", 25000, "HOBO BAGS", "Green", 5],
  ["ogila-hobo-black-bag", "OGILA Hobo Black Bag", 25000, "HOBO BAGS", "Black", 4],
  ["ogila-x-extoriex-studios", "OGILA X Extoriex Studios", 25000, "TOTE BAGS", "Black", 7, [3, 1, 2, 4, 5, 6, 7]],
  ["black-reusable-tote", "Black Reusable Tote Bag", 10000, "TOTE BAGS", "Black", 2],
  ["reusable-tote", "Reusable Tote Bag", 10000, "TOTE BAGS", null, 2],
  ["reusable-xl-tote", "Reusable XL Tote Bag", 20000, "TOTE BAGS", null, 2],
  ["reusable-pouch", "Reusable Pouch", 7000, "POUCHES", null, 2],
];

export const bagProducts = items.map(([id, name, priceAmount, category, color, count, imageOrder]) => ({
  id: id.startsWith("ogila-") ? id : `ogila-${id}`,
  href: `/products/${id.startsWith("ogila-") ? id : `ogila-${id}`}`,
  name,
  text: `${name} ${formatNaira(priceAmount)}`,
  price: formatNaira(priceAmount),
  priceAmount,
  category,
  color,
  sizes: ["One size"],
  images: (imageOrder || Array.from({ length: count }, (_, index) => index + 1)).map((index) =>
    `/assets/bags/${id}/${String(index).padStart(2, "0")}.jpg`,
  ),
  gender: "bags",
}));
