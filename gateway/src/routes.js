import { Router } from "express";
import { cacheMiddleware } from "./middlewares/cache.js";
import { proxyHandler } from "./proxy.js";

export const router = Router();

// health 
router.get("/health", (_req, res) => res.json({ ok: true }));

// only public endpoints are cached
router.get("/products", cacheMiddleware(60), proxyHandler);
router.get("/products/:id", cacheMiddleware(180), proxyHandler);
router.get("/categories", cacheMiddleware(180), proxyHandler);

router.get("/posts", cacheMiddleware(60), proxyHandler);
router.get("/posts/:alias", cacheMiddleware(180), proxyHandler);
router.get("/pages/:alias", cacheMiddleware(300), proxyHandler);

// everything else
router.all("*", proxyHandler);
