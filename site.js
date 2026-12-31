(() => {
  const links = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  function updateNavigation() {
    let current = -1;
    let nearestTop = -Infinity;
    for (let i = 0; i < sections.length; i++) {
      if (!sections[i]) continue;
      const top = sections[i].getBoundingClientRect().top;
      if (top <= 110 && top >= nearestTop) {
        nearestTop = top;
        current = i;
      }
    }
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
