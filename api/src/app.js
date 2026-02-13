import express from "express";
import helmet from "helmet";
import cors from "cors";
import { config } from "./config.js";
import { requestContextMiddleware } from "./middlewares/requestContext.js";
import { requestLogger } from "./middlewares/requestLogger.js";
import { errorHandler } from "./middlewares/errorHandler.js";

import { HealthController } from "./controllers/healthController.js";
import { AuthController } from "./controllers/authController.js";
import { CatalogController } from "./controllers/catalogController.js";
import { CmsController } from "./controllers/cmsController.js";
import { CartController } from "./controllers/cartController.js";
import { OrdersController } from "./controllers/ordersController.js";
import { AdminController } from "./controllers/adminController.js";

import { UserRepositoryKnex } from "./repositories/userRepositoryKnex.js";
import { CategoryRepositoryKnex } from "./repositories/categoryRepositoryKnex.js";
import { ProductRepositoryKnex } from "./repositories/productRepositoryKnex.js";
import { PageRepositoryKnex } from "./repositories/pageRepositoryKnex.js";
import { PostRepositoryKnex } from "./repositories/postRepositoryKnex.js";
import { CartRepositoryKnex } from "./repositories/cartRepositoryKnex.js";
import { OrderRepositoryKnex } from "./repositories/orderRepositoryKnex.js";

import { AuthServiceImpl } from "./services/authService.js";
import { CatalogServiceImpl } from "./services/catalogService.js";
import { CmsServiceImpl } from "./services/cmsService.js";
import { CartServiceImpl } from "./services/cartService.js";
import { OrderServiceImpl } from "./services/orderService.js";
import { AdminServiceImpl } from "./services/adminService.js";

import { KnexUnitOfWork } from "./db/unitOfWork.js";
import { buildRoutes } from "./routes.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: config.requestBodyLimit }));

  app.use(requestContextMiddleware);
  app.use(requestLogger);


  const users = new UserRepositoryKnex();
  const categories = new CategoryRepositoryKnex();
  const products = new ProductRepositoryKnex();
  const pages = new PageRepositoryKnex();
  const posts = new PostRepositoryKnex();
  const cart = new CartRepositoryKnex();
  const orders = new OrderRepositoryKnex();
  const uow = new KnexUnitOfWork();

  const authService = new AuthServiceImpl(users);
  const catalogService = new CatalogServiceImpl(categories, products);
  const cmsService = new CmsServiceImpl(pages, posts);
  const cartService = new CartServiceImpl(cart, products);
  const orderService = new OrderServiceImpl(uow, cart, products, orders);
  const adminService = new AdminServiceImpl(categories, products, pages, posts);

  const controllers = {
    health: new HealthController(),
    auth: new AuthController(authService),
    catalog: new CatalogController(catalogService),
    cms: new CmsController(cmsService),
    cart: new CartController(cartService),
    orders: new OrdersController(orderService),
    admin: new AdminController(adminService)
  };

  app.use(buildRoutes(controllers));
  app.use(errorHandler);

  return app;
}
