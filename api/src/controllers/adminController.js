
import { buildInvalidateHeader } from "../cache/cacheInvalidation.js";
import { ProductNotFoundError, PageNotFoundError, PostNotFoundError } from "../http/errors.js";

export class AdminController {
  constructor(admin) {
    this.admin = admin;
  }

  createCategory = async (req, res) => {
    const out = await this.admin.createCategory(req.body);
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.status(201).json({ id: out.id, name: out.name });
  };

  createProduct = async (req, res) => {
    const out = await this.admin.createProduct(req.body);
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.status(201).json({ id: out.id });
  };

  updateProduct = async (req, res) => {
    const id = Number((req.params).id);
    const out = await this.admin.updateProduct(id, req.body);
    if (!out) {
      throw new ProductNotFoundError();
    }
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.json({ ok: true });
  };

  createPage = async (req, res) => {
    const out = await this.admin.createPage(req.body);
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.status(201).json({ id: out.id });
  };

  updatePage = async (req, res) => {
    const id = Number((req.params).id);
    const out = await this.admin.updatePage(id, req.body);
    if (!out) {
      throw new PageNotFoundError();
    }
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.json({ ok: true });
  };

  createPost = async (req, res) => {
    const out = await this.admin.createPost(req.body);
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.status(201).json({ id: out.id });
  };

  updatePost = async (req, res) => {
    const id = Number((req.params).id);
    const out = await this.admin.updatePost(id, req.body);
    if (!out) {
      throw new PostNotFoundError();
    }
    res.setHeader("x-cache-invalidate", buildInvalidateHeader(out.invalidate));
    res.json({ ok: true });
  };
}
