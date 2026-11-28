(() => {
  'use strict';
  const measurementId = 'G-9LBJXVE4WB';
  const storageKey = 'kanav-analytics-consent';
  // Keep local development and previews out of production reports.
  if (!['kanavbuilds.github.io', 'usword.onrender.com'].includes(location.hostname)) return;
  let loaded = false;
  const readChoice = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };
  const setChoice = value => {
    try { localStorage.setItem(storageKey, value); } catch { /* Session choice still applies. */ }
  };
  function enable() {
    window['ga-disable-' + measurementId] = false;
    if (loaded) {
      window.gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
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
  let enabled = readChoice() === 'granted';
  if (enabled) enable();
  const target = document.querySelector('[data-analytics-controls]');
  if (!target) {
    if (!document.querySelector('a[href*="/privacy/"]')) {
      const privacy = document.createElement('a');
      privacy.className = 'analytics-privacy';
      privacy.href = location.hostname === 'usword.onrender.com' ? '/privacy/' : 'https://kanavbuilds.github.io/privacy/';
      privacy.textContent = 'Privacy';
      (document.querySelector('footer') || document.body).appendChild(privacy);
    }
    return;
  }
  const controls = document.createElement('div');
  controls.className = 'analytics-settings';
  controls.setAttribute('aria-label', 'Website analytics');
  const label = document.createElement('span');
  const toggle = document.createElement('button');
  toggle.type = 'button';

  function renderChoice() {
    label.textContent = 'Analytics ' + (enabled ? 'on' : 'off');
    toggle.textContent = enabled ? 'Disable' : 'Enable';
    toggle.setAttribute('aria-label', enabled ? 'Disable Google Analytics' : 'Enable Google Analytics');
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    setChoice(enabled ? 'granted' : 'denied');
    enabled ? enable() : disable();
    renderChoice();
  });
  renderChoice();
  controls.append(label, toggle);
  target.appendChild(controls);
})();
