/* Map the General cookie banner for Google Analytics (Consent Mode v2).
   The Google tag is downloaded only after "Accept". Reject, Global Privacy
   Control (GPC), and no choice do not load gtag.js and do not send a
   cookieless hit. page_location is sent without query strings. The choice is
   kept in localStorage. Any element with data-consent-open reopens the banner
   ("Cookie settings"). Copy follows the page language: the second path
   segment (/es/en/, /il/he/) or, failing that, <html lang>. */
(function () {
  if (window.__mtgConsentBoot) return;
  window.__mtgConsentBoot = true;
  var KEY = "mtg-analytics-consent";
  var COPY = {
    en: {
      aria: "Cookie choices",
      body: "We use Google Analytics cookies to count visits, only if you accept. The Google script loads only after Accept. Cloudflare Web Analytics (cookieless) runs either way. Display-ad scripts stay off until a certified consent setup is released. ",
      privacy: "Privacy Policy",
      href: "/privacy/#google-analytics",
      accept: "Accept",
      reject: "Reject",
      choices: "Cookie settings"
    },
    es: {
      aria: "Opciones de cookies",
      body: "Usamos cookies de Google Analytics para contar visitas, solo si acepta. El script de Google se carga solo después de Aceptar. Cloudflare Web Analytics (sin cookies) funciona igual. Los scripts de anuncios permanecen desactivados hasta un consentimiento certificado. ",
      privacy: "Política de privacidad",
      href: "/privacy/#google-analytics-es",
      accept: "Aceptar",
      reject: "Rechazar",
      choices: "Opciones de cookies"
    },
    fr: {
      aria: "Choix de cookies",
      body: "Nous utilisons des cookies Google Analytics pour compter les visites, seulement si vous acceptez. Le script Google se charge seulement après Accepter. Cloudflare Web Analytics (sans cookies) fonctionne dans tous les cas. Les scripts publicitaires restent désactivés jusqu’à un consentement certifié. ",
      privacy: "Politique de confidentialité",
      href: "/privacy/#google-analytics-fr",
      accept: "Accepter",
      reject: "Refuser",
      choices: "Choix de cookies"
    },
    de: {
      aria: "Cookie-Auswahl",
      body: "Wir verwenden Google-Analytics-Cookies, um Besuche zu zählen, nur wenn Sie akzeptieren. Das Google-Skript lädt erst nach Akzeptieren. Cloudflare Web Analytics (ohne Cookies) läuft in jedem Fall. Werbeskripte bleiben aus, bis eine zertifizierte Einwilligung freigegeben ist. ",
      privacy: "Datenschutzerklärung",
      href: "/privacy/#google-analytics-de",
      accept: "Akzeptieren",
      reject: "Ablehnen",
      choices: "Cookie-Auswahl"
    },
    it: {
      aria: "Scelte sui cookie",
      body: "Usiamo cookie di Google Analytics per contare le visite, solo se accetti. Lo script di Google si carica solo dopo Accetta. Cloudflare Web Analytics (senza cookie) funziona in ogni caso. Gli script pubblicitari restano disattivati finché non c’è un consenso certificato. ",
      privacy: "Informativa sulla privacy",
      href: "/privacy/#google-analytics-it",
      accept: "Accetta",
      reject: "Rifiuta",
      choices: "Scelte sui cookie"
    },
    pl: {
      aria: "Ustawienia cookies",
      body: "Używamy plików cookie Google Analytics, aby liczyć odwiedziny, tylko jeśli akceptujesz. Skrypt Google ładuje się dopiero po Akceptuj. Cloudflare Web Analytics (bez plików cookie) działa zawsze. Skrypty reklamowe pozostają wyłączone do czasu certyfikowanej zgody. ",
      privacy: "Polityka prywatności",
      href: "/privacy/#google-analytics-pl",
      accept: "Akceptuj",
      reject: "Odrzuć",
      choices: "Ustawienia cookies"
    },
    pt: {
      aria: "Opções de cookies",
      body: "Usamos cookies do Google Analytics para contar visitas, somente se você aceitar. O script do Google é carregado só depois de Aceitar. O Cloudflare Web Analytics (sem cookies) funciona de qualquer forma. Scripts de anúncios ficam desligados até haver consentimento certificado. ",
      privacy: "Política de privacidade",
      href: "/privacy/#google-analytics",
      accept: "Aceitar",
      reject: "Recusar",
      choices: "Opções de cookies"
    },
    he: {
      aria: "בחירת עוגיות",
      body: "אנחנו משתמשים בעוגיות של Google Analytics כדי לספור ביקורים, רק אם תאשרו. הסקריפט של Google נטען רק אחרי אישור. Cloudflare Web Analytics (בלי עוגיות) פועל בכל מקרה. סקריפטי פרסום נשארים כבויים עד להסכמה מוסמכת. ",
      privacy: "מדיניות פרטיות",
      href: "/privacy/#google-analytics",
      accept: "אישור",
      reject: "דחייה",
      choices: "בחירת עוגיות"
    },
    sr: {
      aria: "Izbor kolačića",
      body: "Koristimo kolačiće Google Analytics da bismo brojali posete, samo ako prihvatite. Google skripta se učitava tek posle Prihvati. Cloudflare Web Analytics (bez kolačića) radi u svakom slučaju. Reklamne skripte ostaju isključene do sertifikovanog pristanka. ",
      privacy: "Politika privatnosti",
      href: "/privacy/#google-analytics",
      accept: "Prihvati",
      reject: "Odbij",
      choices: "Izbor kolačića"
    },
    et: {
      aria: "Küpsiste valik",
      body: "Kasutame Google Analyticsi küpsiseid külastuste loendamiseks ainult siis, kui nõustute. Google'i skript laaditakse pärast nuppu Nõustun. Cloudflare Web Analytics (küpsisteta) töötab igal juhul. Reklaamiskriptid püsivad väljas kuni sertifitseeritud nõusolekuni. ",
      privacy: "Privaatsus",
      href: "/privacy/#google-analytics",
      accept: "Nõustun",
      reject: "Keeldun",
      choices: "Küpsiste valik"
    },
    nl: {
      aria: "Cookiekeuze",
      body: "We gebruiken cookies van Google Analytics om bezoeken te tellen, alleen als u akkoord gaat. Het Google-script laadt pas na Akkoord. Cloudflare Web Analytics (zonder cookies) werkt hoe dan ook. Advertentiescripts blijven uit tot gecertificeerde toestemming. ",
      privacy: "Privacy",
      href: "/privacy/#google-analytics",
      accept: "Akkoord",
      reject: "Weigeren",
      choices: "Cookiekeuze"
    },
    fi: {
      aria: "Evästevalinta",
      body: "Käytämme Google Analytics -evästeitä käyntien laskemiseen vain, jos hyväksytte. Googlen skripti latautuu vasta Hyväksy-painikkeen jälkeen. Cloudflare Web Analytics (ilman evästeitä) toimii joka tapauksessa. Mainosskriptit pysyvät pois päältä kunnes sertifioitu suostumus on käytössä. ",
      privacy: "Tietosuoja",
      href: "/privacy/#google-analytics",
      accept: "Hyväksy",
      reject: "Hylkää",
      choices: "Evästevalinta"
    },
    bg: {
      aria: "Избор за бисквитки",
      body: "Използваме бисквитки на Google Analytics, за да броим посещенията, само ако приемете. Скриптът на Google се зарежда само след Приемам. Cloudflare Web Analytics (без бисквитки) работи и в двата случая. Рекламните скриптове остават изключени до сертифицирано съгласие. ",
      privacy: "Политика за поверителност",
      href: "/privacy/#google-analytics",
      accept: "Приемам",
      reject: "Отказвам",
      choices: "Избор за бисквитки"
    }
  };

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  function gtagSafe() {
    if (typeof window.gtag === "function") window.gtag.apply(null, arguments);
  }
  function loadGa() {
    if (window.__mtgGaId) window["ga-disable-" + window.__mtgGaId] = false;
    if (window.__mtgGaLoaded) return;
    var id = window.__mtgGaId;
    if (!id) return;
    window.__mtgGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      functionality_storage: "denied",
      personalization_storage: "denied",
      security_storage: "granted",
      wait_for_update: 500
    });
    window.gtag("set", "ads_data_redaction", true);
    window.gtag("set", "url_passthrough", false);
    window.gtag("consent", "update", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    var cleanLocation = location.origin + location.pathname;
    window.gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: cleanLocation,
      page_path: location.pathname
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  function clearGaCookies() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        ["", "; domain=." + host, "; domain=" + host].forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }
  function pageLang() {
    var parts = location.pathname.split("/");
    var segs = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i]) segs.push(parts[i].toLowerCase());
    }
    if (segs.length >= 2 && COPY[segs[1]]) return segs[1];
    var htmlLang = (document.documentElement.getAttribute("lang") || "en").toLowerCase().split("-")[0];
    if (COPY[htmlLang]) return htmlLang;
    return "en";
  }
  var css =
    "#mtg-consent{position:fixed;left:0;right:0;bottom:0;z-index:80;background:#fff;color:#111;border-top:2px solid #1f2a44;box-shadow:0 -2px 8px rgba(0,0,0,.12);padding:.75rem 1rem;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}" +
    "#mtg-consent .in{max-width:64rem;margin:0 auto;display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between}" +
    "#mtg-consent p{margin:0;flex:1 1 22rem}#mtg-consent a{color:#1f2a44;text-decoration:underline}" +
    "#mtg-consent .b{display:flex;gap:.5rem;flex-wrap:wrap}#mtg-consent button{font:inherit;padding:.45rem 1rem;border-radius:4px;border:2px solid #1f2a44;cursor:pointer;min-height:44px}" +
    "#mtg-consent .acc{background:#1f2a44;color:#fff}#mtg-consent .rej{background:#fff;color:#1f2a44}" +
    "#mtg-consent button:focus-visible{outline:3px solid #b45309;outline-offset:2px}" +
    ".consent-link{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}";
  function ensureStyle() {
    if (document.getElementById("mtg-consent-css")) return;
    var s = document.createElement("style");
    s.id = "mtg-consent-css";
    s.textContent = css;
    document.head.appendChild(s);
  }
  function close() {
    var el = document.getElementById("mtg-consent");
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }
  function choose(v) {
    save(v);
    if (v === "granted") loadGa();
    else {
      // Withdrawal: disable the loaded tag first so the consent update
      // itself and any page-exit hit send nothing to Google.
      if (window.__mtgGaId) window["ga-disable-" + window.__mtgGaId] = true;
      gtagSafe("consent", "update", { analytics_storage: "denied" });
      clearGaCookies();
    }
    close();
  }
  function show(focus, atEnd) {
    ensureStyle();
    if (document.getElementById("mtg-consent")) return;
    var copy = COPY[pageLang()];
    var box = document.createElement("div");
    box.id = "mtg-consent";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", copy.aria);
    if (document.documentElement.getAttribute("dir") === "rtl" || pageLang() === "he") {
      box.setAttribute("dir", "rtl");
    }
    box.innerHTML =
      '<div class="in"><p>' + copy.body +
      '<a href="' + copy.href + '">' + copy.privacy + "</a></p>" +
      '<div class="b"><button type="button" class="acc">' + copy.accept + "</button>" +
      '<button type="button" class="rej">' + copy.reject + "</button></div></div>";
    box.querySelector(".acc").addEventListener("click", function () { choose("granted"); });
    box.querySelector(".rej").addEventListener("click", function () { choose("denied"); });
    if (atEnd) document.body.appendChild(box);
    else if (document.body.firstChild) document.body.insertBefore(box, document.body.firstChild);
    else document.body.appendChild(box);
    if (focus) box.querySelector(".acc").focus();
  }
  function ensureFooterControl() {
    var copy = COPY[pageLang()];
    var footers = document.getElementsByTagName("footer");
    var footer = footers.length ? footers[footers.length - 1] : null;
    if (footer && footer.querySelector("[data-consent-open]")) return;
    ensureStyle();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "consent-link";
    btn.setAttribute("data-consent-open", "1");
    btn.textContent = copy.choices;
    if (!footer) return;
    var holder = document.createElement("div");
    holder.appendChild(btn);
    footer.appendChild(holder);
  }
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-consent-open]") : null;
    if (t) { e.preventDefault(); show(true); }
  });
  function isInstantRedirect() {
    return !!document.querySelector('meta[http-equiv="refresh"]');
  }
  function gpcEnabled() {
    try {
      if (navigator.globalPrivacyControl === true) return true;
    } catch (e) {}
    return false;
  }
  function init() {
    var v = read();
    if (gpcEnabled() && v !== "granted") {
      // GPC is treated as Reject for analytics (nonessential tracking).
      if (v !== "denied") save("denied");
      v = "denied";
      if (window.__mtgGaId) window["ga-disable-" + window.__mtgGaId] = true;
      gtagSafe("consent", "update", { analytics_storage: "denied" });
      clearGaCookies();
    }
    if (v === "granted") loadGa();
    if (isInstantRedirect()) return;
    ensureFooterControl();
    if (v !== "granted" && v !== "denied") show(false);
  }
  // Next.js hydrates the server HTML on DOMContentLoaded. Inserting the banner
  // or a footer control before that makes React throw away the extra nodes.
  // The load event is after hydration. Static pages use the same path.
  function boot() {
    setTimeout(init, 0);
  }
  // First visit: show the banner as soon as the document is parsed, so it
  // paints with the page instead of after load (it was the late largest
  // paint on mobile). It is appended at the end of <body>, which React 19
  // skips while hydrating; the footer control still waits for load.
  function early() {
    var v = read();
    if (gpcEnabled()) {
      if (v !== "denied") save("denied");
      return;
    }
    if (v === "granted" || v === "denied") return;
    if (isInstantRedirect()) return;
    show(false, true);
  }
  if (document.body) early();
  else document.addEventListener("DOMContentLoaded", early);
  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
})();
