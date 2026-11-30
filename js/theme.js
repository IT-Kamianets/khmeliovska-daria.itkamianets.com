(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try { preference = localStorage.getItem('dk-theme'); } catch {}
  const apply = theme => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#19171b' : '#f9f6f2');
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.hidden = false;
      const uk = document.documentElement.lang === 'uk';
      button.setAttribute('aria-label', uk ? `Увімкнути ${theme === 'dark' ? 'світлу' : 'темну'} тему` : `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
      button.querySelector('.theme-label').textContent = theme === 'dark' ? (uk ? 'Світла' : 'Light') : (uk ? 'Темна' : 'Dark');
    }
  };
  apply(['dark', 'light'].includes(preference) ? preference : system.matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', () => {
    apply(document.documentElement.dataset.theme);
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(preference);
      try { localStorage.setItem('dk-theme', preference); } catch {}
    });
  });
  document.addEventListener('languagechange', () => apply(document.documentElement.dataset.theme));
  system.addEventListener('change', event => { if (!['dark', 'light'].includes(preference)) apply(event.matches ? 'dark' : 'light'); });
})();
