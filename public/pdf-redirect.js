// PDF redirect script for GitHub Pages 404 fallback
(function () {
  const path = window.location.pathname;
  const lowerPath = path.toLowerCase();

  // First check if path contains uppercase letters and redirect to lowercase
  if (path !== lowerPath) {
    window.location.replace(lowerPath);
    return;
  }

  // /{filename}.pdf and /atiyah-macdonald/{filename}.pdf both live under /pdfs
  if (path.endsWith(".pdf")) {
    window.location.replace("/pdfs" + path);
  }
})();
