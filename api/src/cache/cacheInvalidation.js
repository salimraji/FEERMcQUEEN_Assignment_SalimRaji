export const CachePatterns = {
  productsAll: "cache:/products*",
  productById: "cache:/products/*",
  categoriesAll: "cache:/categories*",
  postsAll: "cache:/posts*",
  postByAlias: "cache:/posts/*",
  pageByAlias: "cache:/pages/*"
};

export function buildInvalidateHeader(patterns) {
  return patterns.join(",");
}
