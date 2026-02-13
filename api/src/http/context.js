export function getContext(req) {
  if (!req.context) throw new Error("Request context missing");
  return req.context;
}
