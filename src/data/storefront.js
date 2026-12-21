import storefront from "./storefront.json" with { type: "json" };
import { bagProducts } from "./bags.js";
import { womenProducts } from "./womens.js";
import { menProducts } from "./mens.js";
import { convertAudAmount, convertAudPrice, formatNaira } from "../utils/currency.js";

export const products = [
  ...bagProducts,
  ...womenProducts,
  ...menProducts,
  ...storefront.products.filter((product) => product.gender !== "mens").map((product) => {
    const priceAmount = convertAudPrice(product.price);
    return {
      ...product,
      priceAmount,
      price: formatNaira(priceAmount),
      text: product.text
        .replace(/\$(\d+(?:\.\d+)?) AUD/g, (_, amount) => formatNaira(convertAudAmount(amount)))
        .replace(/2 FOR \$(\d+(?:\.\d+)?)/g, (_, amount) => `2 FOR ${formatNaira(convertAudAmount(amount))}`),
      material: product.id.includes("hemp")
        ? "HEMP"
        : product.id.includes("recycled")
          ? "RECYCLED"
          : "ORGANIC",
    };
  }),
];
export const { sections, logos, footerLinks } = storefront;
