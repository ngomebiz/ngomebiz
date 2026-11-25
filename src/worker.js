// Redirects www.ngomebiz.com to the apex domain so search engines index one host;
// everything else is served from ./site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.ngomebiz.com") {
      url.hostname = "ngomebiz.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
