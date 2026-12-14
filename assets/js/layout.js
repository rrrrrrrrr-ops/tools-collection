(function () {
  const isInToolsDir = window.location.pathname.includes("/tools/");
  const prefix = isInToolsDir ? "../" : "./";

  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");

  if (headerEl) {
    headerEl.innerHTML = `
      <header class="site-header">
        <div class="container nav-inner">
          <a class="brand" href="${prefix}index.html">Tools Collection Inventory</a>
          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="${prefix}index.html">All Tools</a>
            <a href="${prefix}tools/image-compressor.html">Image Compressor</a>
            <a href="${prefix}tools/video-compressor.html">Video Compressor</a>
            <a href="${prefix}tools/pdf-merger.html">PDF Merger</a>
            <a href="${prefix}about.html">About</a>
          </nav>
        </div>
      </header>
    `;
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong>Tools Collection Inventory</strong> — Free browser-based utilities with zero server uploads.
          </div>
          <div class="footer-links">
            <a href="${prefix}about.html">About</a>
            <a href="${prefix}privacy-policy.html">Privacy Policy</a>
            <a href="${prefix}contact.html">Contact</a>
          </div>
        </div>
      </footer>
    `;
  }

  const adSlots = document.querySelectorAll(".ad-slot");
  adSlots.forEach((slot) => {
    if (!slot.dataset.initialized) {
      slot.dataset.initialized = "true";
      slot.innerHTML = `<span class="ad-placeholder">Ad Space — Paste your Adsterra, Monetag, or AdSense script in assets/js/layout.js</span>`;
    }
  });
})();
