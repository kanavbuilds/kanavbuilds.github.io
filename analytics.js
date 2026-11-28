(() => {
  'use strict';
  const tokens = {
    'kanavbuilds.github.io': 'b275801408cc4b7a91cf5f513ef4661c',
    'usword.onrender.com': 'db51c9eee2ed43a8bb47f34c68bf8728'
  };
  // Production hostnames only: previews never enter the reports.
  const token = tokens[location.hostname];
  if (token) {
  // Retire the old Google tag and remove its first-party browser data.
  window['ga-disable-G-9LBJXVE4WB'] = true;
  try { localStorage.removeItem('kanav-analytics-consent'); } catch { /* Storage may be blocked. */ }
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of ['', ';domain=' + location.hostname, ';domain=.' + location.hostname]) {
      document.cookie = name + '=;max-age=0;path=/' + domain + ';SameSite=Lax';
    }
  }
  const tag = document.createElement('script');
  tag.type = 'module';
  tag.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  tag.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.body.appendChild(tag);
  }

  // A disclosure only: no consent banner, visitor identifier, or analytics toggle.
  const privacy = document.createElement('details');
  privacy.className = 'site-privacy';
  privacy.id = 'privacy';
  const summary = document.createElement('summary');
  summary.textContent = 'Privacy';
  const text = document.createElement('p');
  text.append('This site uses Cloudflare’s cookieless analytics to measure visits and page performance, without tracking individual visitors. ');
  const more = document.createElement('a');
  more.href = 'https://www.cloudflare.com/web-analytics/';
  more.textContent = 'About Cloudflare Web Analytics';
  text.appendChild(more);
  const contact = document.createElement('a');
  contact.href = 'mailto:kanav200701@gmail.com';
  contact.textContent = 'Contact';
  text.append(' · ', contact);
  privacy.append(summary, text);
  const existing = document.querySelector('[data-site-privacy]');
  const footer = document.querySelector('footer');
  if (existing) existing.replaceWith(privacy);
  else {
    if (!footer) privacy.classList.add('site-privacy-floating');
    (footer || document.body).appendChild(privacy);
  }
  function revealPrivacy() {
    if (location.hash === '#privacy') privacy.open = true;
  }
  revealPrivacy();
  window.addEventListener('hashchange', revealPrivacy);
})();
