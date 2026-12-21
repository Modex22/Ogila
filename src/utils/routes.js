export const formatCollectionTitle = (slug) =>
  slug.replaceAll("-", " ").toUpperCase();
export const collectionPath = (gender, label) =>
  gender === "bags" && label === "Shop All"
    ? "/collections/bags"
    : "/collections/" +
      (label === "Shop All"
        ? "all-" + gender + "-clothing"
        : gender + "-" + label.toLowerCase().replaceAll(" ", "-"));
