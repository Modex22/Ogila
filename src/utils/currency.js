export const NGN_PER_AUD = 900.053699;

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 0,
});

export const formatNaira = (amount) => naira.format(amount);
export const convertAudAmount = (amount) => Math.round(Number(amount) * NGN_PER_AUD);

export function convertAudPrice(price) {
  const match = /^\$(\d+(?:\.\d+)?) AUD$/.exec(price);
  if (!match) throw new Error(`Unsupported legacy price: ${price}`);
  return convertAudAmount(match[1]);
}
