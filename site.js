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

(() => {
  const button = document.querySelector('#check-user-version');
  const status = document.querySelector('#user-version-status');
  if (!button || !status) return;
  button.addEventListener('click', async () => {
    button.disabled = true; status.textContent = '正在读取官网版本…';
    try {
      const response = await fetch('downloads/tengtengshe-release.json', { cache: 'no-store' });
      if (!response.ok) throw Error();
      const info = await response.json();
      if (typeof info.version !== 'string' || !/^\d+\.\d+\.\d+(?:\.\d+)?$/.test(info.version)) throw Error();
      if (typeof info.extensionVersion !== 'string' || !/^\d+\.\d+\.\d+(?:\.\d+)?$/.test(info.extensionVersion)) throw Error();
      status.textContent = '官网扩展 v' + info.extensionVersion + ' · 油猴 v' + info.version + '。';
    } catch { status.textContent = '暂时无法读取版本，请稍后重试。'; }
    finally { button.disabled = false; }
  });
})();
