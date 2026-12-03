/* Basic consent mode: the Google tag is not requested until a visitor opts in. */
(() => {
  'use strict';

  const measurementId = 'G-B7RCEWCGDY';
  const choiceKey = 'qed-ai-analytics-choice-v1';
  const choices = new Set(['allow', 'decline']);
  let tagLoaded = false;

  function readChoice() {
    try {
      const value = localStorage.getItem(choiceKey);
      return choices.has(value) ? value : null;
    } catch {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(choiceKey, value);
    } catch {
      // Storage can be unavailable; the choice still applies to this page.
    }
  }

  function clearAnalyticsCookies() {
    const names = document.cookie.split(';').map(part => part.trim().split('=')[0]);
    const host = location.hostname;
    const domains = ['', host, `.${host}`, '.qedartifacts.org'];
    for (const name of names) {
      if (name !== '_ga' && !name.startsWith('_ga_')) continue;
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax${domain ? `; domain=${domain}` : ''}`;
      }
    }
  }

  function loadAnalytics() {
    if (tagLoaded) return;
    tagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.append(tag);
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-choice';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Analytics choice');
  panel.hidden = true;
  panel.innerHTML = `
    <div class="analytics-choice-copy">
      <strong>Help us understand how this site is used?</strong>
      <p>With your permission, Google Analytics measures visits and interactions, including enhanced events such as scrolls and outbound clicks. You can decline or change your choice later. <a href="/privacy/">Read our privacy notice</a>.</p>
    </div>
    <div class="analytics-choice-actions">
      <button type="button" data-analytics-choice="decline">Decline</button>
      <button type="button" data-analytics-choice="allow">Allow analytics</button>
    </div>`;

  function showChoice() {
    panel.hidden = false;
    panel.querySelector('[data-analytics-choice="decline"]').focus();
  }

  function choose(value) {
    saveChoice(value);
    panel.hidden = true;
    if (value === 'allow') {
      if (tagLoaded) {
        window[`ga-disable-${measurementId}`] = false;
        window.gtag('consent', 'update', { analytics_storage: 'granted' });
        window.gtag('config', measurementId);
      } else {
        loadAnalytics();
      }
    } else if (tagLoaded) {
      window[`ga-disable-${measurementId}`] = true;
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      clearAnalyticsCookies();
    }
  }

  panel.addEventListener('click', event => {
    const choice = event.target.closest('[data-analytics-choice]')?.dataset.analyticsChoice;
    if (choices.has(choice)) choose(choice);
  });
  document.body.append(panel);

  document.querySelectorAll('footer div').forEach(links => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'analytics-preferences';
    button.textContent = 'Privacy choices';
    button.addEventListener('click', showChoice);
    links.append(button);
  });
  document.querySelectorAll('[data-analytics-preferences]').forEach(button => {
    button.addEventListener('click', showChoice);
  });

  if (readChoice() === 'allow') loadAnalytics();
  else if (!readChoice()) panel.hidden = false;
})();
