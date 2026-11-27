// Redirects www.ngomebiz.com to the apex domain so search engines index one host,
// and the bare root to the English page (/en/; Kiswahili is at /sw/).
// Everything else is served from ./site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let redirect = false;
    if (url.hostname === "www.ngomebiz.com") {
      url.hostname = "ngomebiz.com";
      redirect = true;
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      url.pathname = "/en/";
      redirect = true;
    }
    if (redirect) return Response.redirect(url.toString(), 301);
    return env.ASSETS.fetch(request);
  },
};
