function renderFooter() {
  const footer = document.getElementById("footer");
  if (!footer) return;
  footer.innerHTML = `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-logo">
          <img src="/assets/images/logo/logo.png" alt="Hospital CMS Logo">
          <p>© Copyright 2026 Smart Clinic Management System. All Rights Reserved.</p>
        </div>
      </div>
    </footer>`;
}

renderFooter();