(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Theme
  $('#theme').addEventListener('click', () => {
    const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* storage blocked */ }
  });

  // Mobile menu
  const menu = $('#menu');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', open);
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Highlight the section in view
  const links = $$('#nav a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.find((a) => a.hash === `#${entry.target.id}`);
      if (link) link.setAttribute('aria-current', entry.isIntersecting);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((section) => spy.observe(section));

  // Fade in on scroll
  if (!reducedMotion) {
    root.classList.add('js');
    const reveal = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.add('is-visible');
        reveal.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach((el) => reveal.observe(el));
  }

  // Screenshot switcher
  const tabs = $$('.shot-tabs button');
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    const src = `assets/images/projects/surveillance-${tab.dataset.shot}.webp`;
    $('#shot').src = src;
    $('#shot').alt = `${tab.textContent} view of the surveillance web app`;
    $('#shot-link').href = src;
    tabs.forEach((t) => t.setAttribute('aria-pressed', t === tab));
  }));

  // Copy email
  const copy = $('#copy');
  copy.addEventListener('click', async () => {
    const label = 'Copy email address';
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      copy.textContent = 'Copied';
    } catch (e) {
      copy.textContent = copy.dataset.email;
    }
    setTimeout(() => { copy.textContent = label; }, 2500);
  });
})();
