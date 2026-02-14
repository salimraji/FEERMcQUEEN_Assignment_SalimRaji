
import { ProductNotFoundError } from "../http/errors.js";

export class CatalogController {
  constructor(catalog) {
    this.catalog = catalog;
  }

  listProducts = async (req, res) => {
    const page = Number((req.query).page);
    const limit = Number((req.query).limit);
    const out = await this.catalog.listProducts({ page, limit });
    res.json(out);
  };

  getProduct = async (req, res) => {
    const id = Number((req.params).id);
    const out = await this.catalog.getProduct(id);
    if (!out) {
      throw new ProductNotFoundError();
    }
    res.json(out);
  };

  listCategories = async (_req, res) => {
    const out = await this.catalog.listCategories();
    res.json(out);
  };
}
