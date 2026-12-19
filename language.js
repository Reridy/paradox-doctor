'use strict';

const PD_LANGUAGE_KEY = 'paradoxDoctorLanguageV1';

function pdText(english, korean) {
  return document.documentElement.lang.toLowerCase().startsWith('ko') ? korean : english;
}

function pdGetLanguagePreference() {
  try { return localStorage.getItem(PD_LANGUAGE_KEY); } catch { return null; }
}

function pdSetLanguagePreference(language) {
  try { localStorage.setItem(PD_LANGUAGE_KEY, language); } catch {}
}

(() => {
  const pairs = new Map([
    ['/paradox-doctor/', '/paradox-doctor/ko/'],
    ['/paradox-doctor/index.html', '/paradox-doctor/ko/'],
    ['/paradox-doctor/errors/hoi4-error-log-guide.html', '/paradox-doctor/ko/errors/hoi4-error-log-guide.html'],
    ['/paradox-doctor/errors/hoi4-focus-tree-not-showing.html', '/paradox-doctor/ko/errors/hoi4-focus-tree-not-showing.html'],
    ['/paradox-doctor/errors/hoi4-crash-same-date.html', '/paradox-doctor/ko/errors/hoi4-crash-same-date.html'],
    ['/paradox-doctor/errors/hoi4-mod-crash-after-adding-state.html', '/paradox-doctor/ko/errors/hoi4-mod-crash-after-adding-state.html'],
    ['/paradox-doctor/errors/hoi4-localization-raw-key.html', '/paradox-doctor/ko/errors/hoi4-localization-raw-key.html'],
    ['/paradox-doctor/errors/hoi4-map-state.html', '/paradox-doctor/ko/errors/hoi4-map-state.html'],
    ['/paradox-doctor/errors/hoi4-mod-broken-after-update.html', '/paradox-doctor/ko/errors/hoi4-mod-broken-after-update.html'],
    ['/paradox-doctor/errors/duplicate-localization.html', '/paradox-doctor/ko/errors/duplicate-localization.html'],
    ['/paradox-doctor/errors/unexpected-token.html', '/paradox-doctor/ko/errors/unexpected-token.html'],
    ['/paradox-doctor/errors/unknown-effect.html', '/paradox-doctor/ko/errors/unknown-effect.html'],
    ['/paradox-doctor/errors/vic3-localization.html', '/paradox-doctor/ko/errors/vic3-localization.html'],
    ['/paradox-doctor/errors/vic3-scope.html', '/paradox-doctor/ko/errors/vic3-scope.html'],
    ['/paradox-doctor/errors/vic3-journal-events.html', '/paradox-doctor/ko/errors/vic3-journal-events.html'],
    ['/paradox-doctor/errors/vic3-journal-entry-not-working.html', '/paradox-doctor/ko/errors/vic3-journal-entry-not-working.html'],
    ['/paradox-doctor/errors/vic3-map-state.html', '/paradox-doctor/ko/errors/vic3-map-state.html'],
    ['/paradox-doctor/errors/vic3-thousands-of-errors.html', '/paradox-doctor/ko/errors/vic3-thousands-of-errors.html']
  ]);
  const localizedKoreanGuides = new Set([
    'errors/hoi4-error-log-guide.html',
    'errors/hoi4-focus-tree-not-showing.html',
    'errors/hoi4-crash-same-date.html',
    'errors/hoi4-mod-crash-after-adding-state.html',
    'errors/hoi4-localization-raw-key.html',
    'errors/hoi4-map-state.html',
    'errors/hoi4-mod-broken-after-update.html',
    'errors/duplicate-localization.html',
    'errors/unexpected-token.html',
    'errors/unknown-effect.html',
    'errors/vic3-localization.html',
    'errors/vic3-scope.html',
    'errors/vic3-journal-events.html',
    'errors/vic3-journal-entry-not-working.html',
    'errors/vic3-map-state.html',
    'errors/vic3-thousands-of-errors.html'
  ]);

  const saved = pdGetLanguagePreference();
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  const browserPrefersKorean = browserLanguages.some(language => String(language).toLowerCase().startsWith('ko'));
  const koreanTarget = pairs.get(location.pathname);

  if (koreanTarget && (saved === 'ko' || (!saved && browserPrefersKorean))) {
    location.replace(`${koreanTarget}${location.search}${location.hash}`);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language-choice]').forEach(link => {
      link.addEventListener('click', () => pdSetLanguagePreference(link.dataset.languageChoice));
    });
  });

  document.addEventListener('click', event => {
    if (!document.documentElement.lang.toLowerCase().startsWith('ko')) return;
    const link = event.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href') || '';
    if (!href.startsWith('errors/') || localizedKoreanGuides.has(href)) return;
    event.preventDefault();
    location.href = `../${href}`;
  });
})();
