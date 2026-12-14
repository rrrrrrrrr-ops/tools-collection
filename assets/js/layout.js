(function () {
  const inToolsFolder = window.location.pathname.includes("/tools/");
  const rootPath = inToolsFolder ? "../" : "./";
  const toolsPath = inToolsFolder ? "./" : "./tools/";

  const headerHTML = `
    <header class="site-header">
      <div class="nav-wrap">
        <a class="brand" href="${rootPath}index.html">AllInOneTools</a>
        <nav class="nav-links" aria-label="Main navigation">
          <a href="${rootPath}index.html">All Tools</a>
          <a href="${toolsPath}image-compressor.html">Image Compressor</a>
          <a href="${toolsPath}video-compressor.html">Video Compressor</a>
          <a href="${toolsPath}pdf-merger.html">PDF Merger</a>
          <a href="${rootPath}about.html">About</a>
        </nav>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="site-footer">
      <div class="footer-wrap">
        <div>
          <strong>AllInOneTools</strong> — Free online tools running 100% in your browser. Zero uploads, zero cost.
        </div>
        <div class="footer-links">
          <a href="${rootPath}index.html">Home</a>
          <a href="${rootPath}about.html">About</a>
          <a href="${rootPath}privacy-policy.html">Privacy Policy</a>
          <a href="${rootPath}contact.html">Contact</a>
        </div>
      </div>
    </footer>
  `;

  const headerTarget = document.getElementById("site-header");
  const footerTarget = document.getElementById("site-footer");

  if (headerTarget) headerTarget.innerHTML = headerHTML;
  if (footerTarget) footerTarget.innerHTML = footerHTML;

  function injectAds() {
    const adSlots = document.querySelectorAll(".ad-slot");
    if (!adSlots.length) return;

    adSlots.forEach((slot) => {
      if (!slot.dataset.filled) {
        slot.innerHTML = `<span>Ad Space — Paste your Adsterra, Monetag, or AdSense script in assets/js/layout.js</span>`;
        slot.dataset.filled = "true";
      }
    });
  }

  injectAds();
})();
