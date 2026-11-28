(() => {
  'use strict';
  const measurementId = 'G-9LBJXVE4WB';
  const storageKey = 'kanav-analytics-consent';
  // Keep local development and previews out of production reports.
  if (location.hostname !== 'kanavbuilds.github.io') return;
  let loaded = false;
  let banner;
  const readChoice = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };
  const setChoice = value => {
    try { localStorage.setItem(storageKey, value); } catch { /* Session choice still applies. */ }
  };
  function enable() {
    window['ga-disable-' + measurementId] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(tag);
  }
  function disable() {
    window['ga-disable-' + measurementId] = true;
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', ';domain=kanavbuilds.github.io', ';domain=.kanavbuilds.github.io']) {
        document.cookie = name + '=;max-age=0;path=/' + domain + ';SameSite=Lax';
      }
    }
  }
  function showChoice() {
    if (banner) { banner.querySelector('button').focus(); return; }
    banner = document.createElement('aside');
    banner.className = 'analytics-choice';
    banner.setAttribute('aria-label', 'Optional website analytics');
    const text = document.createElement('p');
    text.textContent = 'Allow visit analytics? Google Analytics helps me understand which pages people read and how they find this site.';
    const details = document.createElement('a');
    details.href = '/privacy/'; details.textContent = 'Details';
    const actions = document.createElement('div');
    for (const [label, value] of [['Allow analytics', 'granted'], ['No thanks', 'denied']]) {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = label;
      button.addEventListener('click', () => {
        setChoice(value);
        value === 'granted' ? enable() : disable();
        banner.remove(); banner = null;
      });
      actions.appendChild(button);
    }
    actions.appendChild(details); banner.append(text, actions); document.body.appendChild(banner);
  }
  const settings = document.createElement('button');
  settings.type = 'button'; settings.className = 'analytics-settings'; settings.textContent = 'Analytics preferences';
  settings.addEventListener('click', showChoice);
  const footer = document.querySelector('footer') || document.body;
  footer.appendChild(settings);
  if (readChoice() === 'granted') enable();
  else if (readChoice() !== 'denied') showChoice();
})();
