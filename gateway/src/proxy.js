import axios from "axios";
import { config } from "./config.js";
import { logger } from "./logger.js";
import { invalidateByPatterns } from "./middlewares/cache.js";

function pickHeaders(req) {
  const headers = {};
  const forward = ["authorization", "content-type", "x-request-id"];
  for (const h of forward) {
    const v = req.header(h);
    if (v) headers[h] = v;
  }
  return headers;
}

export async function proxyHandler(req, res) {
  const url = `${config.apiBaseUrl}${req.originalUrl}`;
  try {
    const resp = await axios.request({
      url,
      method: req.method.toLowerCase(),
      headers: pickHeaders(req),
      data: req.body,
      validateStatus: () => true,
    });

    const invalidateHeader = resp.headers["x-cache-invalidate"];
    if (invalidateHeader) {
      const patterns = String(invalidateHeader)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      if (patterns.length) {
        invalidateByPatterns(patterns).catch((err) =>
          logger.error({ msg: "cache invalidation failed", err, patterns, service: "gateway" })
        );
      }
    }

    const requestId = req.requestId;
    if (requestId) res.setHeader("x-request-id", requestId);

    res.status(resp.status).set(resp.headers);
    res.removeHeader("transfer-encoding");

    return res.send(resp.data);
  } catch (e) {
    logger.error({ msg: "proxy error", err: e?.message ?? String(e), service: "gateway" });
    return res
      .status(502)
      .json({ error: { code: "BAD_GATEWAY", message: "Upstream error", requestId: req.requestId } });
  }
}
