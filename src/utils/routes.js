export const formatCollectionTitle = (slug) =>
  slug.replaceAll("-", " ").toUpperCase();
export const collectionPath = (gender, label) =>
  "/collections/" +
  (label === "Shop All"
    ? "all-" + gender + "-clothing"
    : gender + "-" + label.toLowerCase().replaceAll(" ", "-"));
