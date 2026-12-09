// Doodle Nook: small progressive enhancements. Every page still works without this file.
(() => {
  // Header: glass + hairline once the page scrolls (as on So Pure Skin)
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  btn?.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  });

  // Category filter on /books/ (also from links like /books/#Business)
  const grid = document.querySelector('[data-filterable]');
  const chips = [...document.querySelectorAll('.fchip[data-filter]')];
  const applyFilter = (f) => {
    if (!grid || !chips.some((c) => c.dataset.filter === f)) return;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
    grid.querySelectorAll('.book-card').forEach((card) => (card.hidden = f !== 'all' && card.dataset.category !== f));
  };
  chips.forEach((chip) =>
    chip.addEventListener('click', () => {
      applyFilter(chip.dataset.filter);
      history.replaceState(null, '', chip.dataset.filter === 'all' ? location.pathname : '#' + encodeURIComponent(chip.dataset.filter));
    })
  );
  if (location.hash) applyFilter(decodeURIComponent(location.hash.slice(1)));

  // Tabs on book pages
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
      })
    );
  });

  // Amazon.com is the default. Only visitors whose timezone is in one of these countries get their local store.
  const primary = document.querySelector('[data-primary][data-links]');
  if (primary) {
    const links = JSON.parse(primary.dataset.links);
    const tzMap = { 'Europe/London': 'GB', 'Europe/Dublin': 'GB', 'Europe/Berlin': 'DE', 'Europe/Vienna': 'DE', 'Europe/Zurich': 'DE', 'Europe/Paris': 'FR', 'Europe/Brussels': 'FR', 'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU', 'Australia/Perth': 'AU', 'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA', 'America/Winnipeg': 'CA', 'America/Halifax': 'CA' };
    let code = null;
    try { code = tzMap[Intl.DateTimeFormat().resolvedOptions().timeZone]; } catch {}
    if (code && links[code]) {
      const { url, domain } = links[code];
      document.querySelectorAll('[data-primary]').forEach((a) => {
        a.href = url;
        const d = a.querySelector('[data-domain]');
        if (d) d.textContent = domain.replace('amazon.', 'Amazon.');
      });
      document.querySelector(`.mk[data-mk="${code}"]`)?.classList.add('local');
    }
  }

  // Count Amazon clicks in Google Analytics (only when GA is configured)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-amazon]');
    if (a && typeof window.gtag === 'function') window.gtag('event', 'amazon_click', { link_url: a.href, page_path: location.pathname, transport_type: 'beacon' });
  });
})();
