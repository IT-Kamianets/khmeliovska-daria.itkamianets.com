(() => {
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const mobile = matchMedia('(max-width: 900px)');
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    const uk = document.documentElement.lang === 'uk';
    menu.innerHTML = `${open ? (uk ? 'Закрити' : 'Close') : (uk ? 'Меню' : 'Menu')} <span aria-hidden="true">${open ? '−' : '＋'}</span>`;
    navigation.classList.toggle('is-open', open);
    navigation.inert = mobile.matches && !open;
  };
  if (menu && navigation) {
    document.documentElement.classList.add('has-menu');
    menu.hidden = false;
    setMenu(false);
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    navigation.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      setMenu(false);
      const target = document.querySelector(link.hash);
      if (mobile.matches && target) { target.setAttribute('tabindex', '-1'); target.focus({preventScroll: true}); }
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); } });
    document.addEventListener('click', event => { if (!event.target.closest('.site-header')) setMenu(false); });
    mobile.addEventListener('change', () => setMenu(false));
    document.addEventListener('languagechange', () => setMenu(menu.getAttribute('aria-expanded') === 'true'));
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('#navigation a')];
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        links.forEach(link => { if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
      }
    }, {rootMargin: '-15% 0px -55% 0px', threshold: 0});
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveal.unobserve(entry.target); } }), {threshold: 0.12});
      document.querySelectorAll('.portrait, .movement, .project-state').forEach(item => reveal.observe(item));
    }
  }
})();
