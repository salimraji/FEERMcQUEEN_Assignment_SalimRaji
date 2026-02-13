import { z } from "zod";

export const paginationQuery = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10)
});

export const idParam = z.object({ id: z.coerce.number().int().positive() });
export const itemIdParam = z.object({ itemId: z.coerce.number().int().positive() });
export const aliasParam = z.object({ alias: z.string().min(1).max(100) });

export const registerBody = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100)
});

export const loginBody = registerBody;

export const addCartItemBody = z.object({
  productId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().positive().max(100)
});

export const updateCartItemBody = z.object({
  quantity: z.coerce.number().int().positive().max(100)
});


export const createCategoryBody = z.object({ name: z.string().min(1).max(100) });

export const createProductBody = z.object({
  categoryId: z.coerce.number().int().positive(),
  name: z.string().min(1).max(200),
  description: z.string().min(0).max(2000).default(""),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().nonnegative()
});

export const updateProductBody = z.object({
  categoryId: z.coerce.number().int().positive().optional(),
  name: z.string().min(1).max(200).optional(),
  description: z.string().min(0).max(2000).optional(),
  price: z.coerce.number().positive().optional(),
  stock: z.coerce.number().int().nonnegative().optional()
}).refine(obj => Object.keys(obj).length > 0, { message: "At least one field required" });

export const createPageBody = z.object({
  alias: z.string().min(1).max(100),
  title: z.string().min(1).max(200),
  content: z.string().min(0).max(10000).default("")
});

export const updatePageBody = z.object({
  alias: z.string().min(1).max(100).optional(),
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(0).max(10000).optional()
}).refine(obj => Object.keys(obj).length > 0, { message: "At least one field required" });

export const createPostBody = z.object({
  alias: z.string().min(1).max(100),
  title: z.string().min(1).max(200),
  content: z.string().min(0).max(10000).default("")
});

export const updatePostBody = z.object({
  alias: z.string().min(1).max(100).optional(),
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(0).max(10000).optional()
}).refine(obj => Object.keys(obj).length > 0, { message: "At least one field required" });
