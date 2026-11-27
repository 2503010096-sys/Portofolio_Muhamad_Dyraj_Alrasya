/* ===== DYRAJ PORTFOLIO — SHARED COMPONENTS ===== */

(function () {
  /* ---- NAV ---- */
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const navLinks = [
    { href: 'index.html',     label: 'Home' },
    { href: 'about.html',     label: 'About' },
    { href: 'skills.html',    label: 'Skills' },
    { href: 'projects.html',  label: 'Projects' },
    { href: 'education.html', label: 'Education' },
    { href: 'blog.html',      label: 'Blog' },
    { href: 'contact.html',   label: 'Contact' },
  ];

  function buildNav() {
    const nav = document.createElement('nav');
    nav.className = 'dyraj_nav';

    const inner = document.createElement('div');
    inner.className = 'dyraj_nav-inner';

    // Logo
    const logo = document.createElement('a');
    logo.href = 'index.html';
    logo.className = 'dyraj_logo';
    logo.innerHTML = 'Dheerajrasya<span>.</span>';

    // Desktop links
    const ul = document.createElement('ul');
    ul.className = 'dyraj_nav-links';
    navLinks.forEach(({ href, label }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (href === currentPage) a.classList.add('dyraj_active');
      li.appendChild(a);
      ul.appendChild(li);
    });

    // Hamburger
    const btn = document.createElement('button');
    btn.className = 'dyraj_hamburger';
    btn.setAttribute('aria-label', 'Menu');
    btn.innerHTML = '<span></span><span></span><span></span>';

    inner.appendChild(logo);
    inner.appendChild(ul);
    inner.appendChild(btn);
    nav.appendChild(inner);

    // Mobile menu
    const mob = document.createElement('ul');
    mob.className = 'dyraj_mobile-menu';
    navLinks.forEach(({ href, label }) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      li.appendChild(a);
      mob.appendChild(li);
    });
    nav.appendChild(mob);

    btn.addEventListener('click', () => {
      btn.classList.toggle('open');
      mob.classList.toggle('open');
    });

    document.body.prepend(nav);
  }

  /* ---- FOOTER ---- */
  function buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'dyraj_footer';
    footer.innerHTML = `
      <div class="dyraj_container">
        <ul class="dyraj_footer-links">
          ${navLinks.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}
        </ul>
        <p>© 2025 Muhamad Dyraj Alrasya · Teknik Informatika — Universitas Perjuangan</p>
      </div>
    `;
    document.body.appendChild(footer);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildNav();
    buildFooter();
  });
})();
