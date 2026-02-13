

import { ValidationError } from "../http/errors.js";

export function validate(schema) {
  return (req, _res, next) => {
    try {
      if (schema.body) req.body = schema.body.parse(req.body);
      if (schema.params) req.params = schema.params.parse(req.params);
      if (schema.query) req.query = schema.query.parse(req.query);
      next();
    } catch (e) {
      throw new ValidationError("Invalid request", e?.issues ?? e);
    }
  };
}
