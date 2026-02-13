import { Router } from "express";
import { validate } from "./middlewares/validate.js";
import { asyncHandler } from "./utils/asyncHandler.js";
import {
  paginationQuery,
  idParam,
  aliasParam,
  registerBody,
  loginBody,
  addCartItemBody,
  updateCartItemBody,
  itemIdParam,
  createCategoryBody,
  createProductBody,
  updateProductBody,
  createPageBody,
  updatePageBody,
  createPostBody,
  updatePostBody
} from "./validation/schemas.js";
import { authRequired, requireRole } from "./middlewares/auth.js";
export function buildRoutes(controllers) {
  const r = Router();

  r.get("/health", controllers.health.get);

  // Auth
  r.post("/auth/register", validate({ body: registerBody }), asyncHandler(controllers.auth.register));
  r.post("/auth/login", validate({ body: loginBody }), asyncHandler(controllers.auth.login));
  r.get("/me", authRequired, asyncHandler(controllers.auth.me));

  // Catalog 
  r.get("/categories", asyncHandler(controllers.catalog.listCategories));
  r.get("/products", validate({ query: paginationQuery }), asyncHandler(controllers.catalog.listProducts));
  r.get("/products/:id", validate({ params: idParam }), asyncHandler(controllers.catalog.getProduct));

  // CMS
  r.get("/pages/:alias", validate({ params: aliasParam }), asyncHandler(controllers.cms.getPage));
  r.get("/posts", validate({ query: paginationQuery }), asyncHandler(controllers.cms.listPosts));
  r.get("/posts/:alias", validate({ params: aliasParam }), asyncHandler(controllers.cms.getPost));

  // Customer
  r.get("/cart", authRequired, requireRole("customer"), asyncHandler(controllers.cart.getCart));
  r.post("/cart/items", authRequired, requireRole("customer"), validate({ body: addCartItemBody }), asyncHandler(controllers.cart.addItem));
  r.put("/cart/items/:itemId", authRequired, requireRole("customer"), validate({ params: itemIdParam, body: updateCartItemBody }), asyncHandler(controllers.cart.updateItem));
  r.delete("/cart/items/:itemId", authRequired, requireRole("customer"), validate({ params: itemIdParam }), asyncHandler(controllers.cart.deleteItem));

  r.post("/orders/checkout", authRequired, requireRole("customer"), asyncHandler(controllers.orders.checkout));
  r.get("/orders", authRequired, requireRole("customer"), validate({ query: paginationQuery }), asyncHandler(controllers.orders.list));
  r.get("/orders/:id", authRequired, requireRole("customer"), validate({ params: idParam }), asyncHandler(controllers.orders.details));
  r.post("/orders/:id/pay", authRequired, requireRole("customer"), validate({ params: idParam }), asyncHandler(controllers.orders.pay));

  // Admin
  r.post("/admin/categories", authRequired, requireRole("admin"), validate({ body: createCategoryBody }), asyncHandler(controllers.admin.createCategory));
  r.post("/admin/products", authRequired, requireRole("admin"), validate({ body: createProductBody }), asyncHandler(controllers.admin.createProduct));
  r.put("/admin/products/:id", authRequired, requireRole("admin"), validate({ params: idParam, body: updateProductBody }), asyncHandler(controllers.admin.updateProduct));

  r.post("/admin/pages", authRequired, requireRole("admin"), validate({ body: createPageBody }), asyncHandler(controllers.admin.createPage));
  r.put("/admin/pages/:id", authRequired, requireRole("admin"), validate({ params: idParam, body: updatePageBody }), asyncHandler(controllers.admin.updatePage));

  r.post("/admin/posts", authRequired, requireRole("admin"), validate({ body: createPostBody }), asyncHandler(controllers.admin.createPost));
  r.put("/admin/posts/:id", authRequired, requireRole("admin"), validate({ params: idParam, body: updatePostBody }), asyncHandler(controllers.admin.updatePost));

  return r;
}
