const TARGET_ORIGIN = "https://shctechclub.com";
const TARGET_BASE = "/ai-greenhouse";

export default {
  fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname === "/index.html" ? "/" : url.pathname;
    const destination = `${TARGET_ORIGIN}${TARGET_BASE}${path}${url.search}`;
    return Response.redirect(destination, 301);
  },
};
