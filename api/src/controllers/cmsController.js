
export class CmsController {
  constructor(cms) {
    this.cms = cms;
  }

  getPage = async (req, res) => {
    const alias = String((req.params).alias);
    const out = await this.cms.getPage(alias);
    res.json(out);
  };

  listPosts = async (req, res) => {
    const page = Number((req.query).page);
    const limit = Number((req.query).limit);
    const out = await this.cms.listPosts({ page, limit });
    res.json(out);
  };

  getPost = async (req, res) => {
    const alias = String((req.params).alias);
    const out = await this.cms.getPost(alias);
    res.json(out);
  };
}
