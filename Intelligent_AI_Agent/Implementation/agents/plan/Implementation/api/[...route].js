const app = require("../src/backend/server.js");

module.exports = function handler(request, response) {
  const requestUrl = request.url || "/";
  if (!requestUrl.startsWith("/api/") && requestUrl !== "/api") {
    request.url = `/api${requestUrl.startsWith("/") ? requestUrl : `/${requestUrl}`}`;
  }
  return app(request, response);
};
