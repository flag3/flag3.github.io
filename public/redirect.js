// Runs on GitHub Pages' 404 page. Sends old addresses, such as /pi1_pic.pdf and
// /atiyah-macdonald/Modules.pdf, to where the files are now.
(function () {
  const { pathname } = window.location;
  const name = pathname.toLowerCase().replaceAll("_", "-");
  const target = name.endsWith(".pdf") && !name.startsWith("/pdfs/") ? "/pdfs" + name : name;
  if (target !== pathname) {
    window.location.replace(target);
  }
})();
