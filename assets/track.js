/* Ad results counter. Runs only for visitors who arrive from one of our Google ads.
   Counts one contact per visit when they tap Call or Text. Never sends names, numbers or message text.
   Everyone else: nothing loads. Browsers that send Global Privacy Control are left out. */
(function(){
  if (location.hostname.indexOf('classicstylesdayspas.com') < 0) return;
  if (navigator.globalPrivacyControl) return;
  var fromAd = /[?&](gclid|gbraid|wbraid)=/.test(location.search) || /(^|;\s*)_gcl_(aw|gb|ag)=/.test(document.cookie);
  if (!fromAd) return;
  var ID = 'AW-18529055587', SENT = 'cs-ad-contact';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, { allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="sms:"]'); if (!a) return;
    try { if (sessionStorage.getItem(SENT)) return; sessionStorage.setItem(SENT, '1'); } catch (err) {}
    window.gtag('event', 'conversion', { send_to: ID + '/SbCvCJWOgtkdEOPmq4NF', value: 1.0, currency: 'USD', transport_type: 'beacon' });
  }, true);
})();

/* Cookie-free visit + tap counter (GoatCounter). Counts page views and taps on Call / Text / Directions.
   No cookies, no personal data. Does nothing until GC_CODE is set. */
(function(){
  var GC_CODE = ''; // e.g. 'classicstyles' -> https://classicstyles.goatcounter.com
  if (!GC_CODE || location.hostname.indexOf('classicstylesdayspas.com') < 0) return;
  var s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GC_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
  function kind(a){
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) return 'tap-call';
    if (h.indexOf('sms:') === 0) return 'tap-text';
    if (/google\.[a-z.]+\/maps|maps\.app\.goo|g\.page|goo\.gl\/maps/.test(h) && h.indexOf('/review') < 0) return 'tap-directions';
    if (h.indexOf('/review') > -1) return 'tap-review';
    if (h.indexOf('/try-on/') === 0) return 'tap-try-on';
    return null;
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var k = kind(a); if (!k || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: k + (location.pathname.indexOf('/es/') === 0 ? '-es' : ''), title: k, event: true });
  }, true);
})();
