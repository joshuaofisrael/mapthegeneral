/* Map the General cookie banner for Google Analytics (Consent Mode v2, advanced).
   gtag.js is already in the page. This file does not download it.
   Accept grants analytics_storage. Reject denies it. Ads storage stays denied.
   The choice is kept in localStorage. A stored Reject is applied in the head,
   before gtag config. Any element with data-consent-open reopens the banner.
   Copy follows the page language: the second path segment (/es/en/, /il/he/)
   or, failing that, <html lang>. */
(function () {
  if (window.__mtgConsentBoot) return;
  window.__mtgConsentBoot = true;
  var KEY = "mtg-analytics-consent";
  var COPY = {
    en: {
      aria: "Cookie choices",
      body: "Google Analytics loads on every visit. In the EEA, the UK and Switzerland, analytics cookies are set only after Accept, and before that only cookieless pings are sent. Elsewhere, analytics is on by default. Reject turns it off. Cloudflare Web Analytics (cookieless) runs either way. ",
      privacy: "Privacy Policy",
      href: "/privacy/#google-analytics",
      accept: "Accept",
      reject: "Reject",
      choices: "Cookie choices"
    },
    es: {
      aria: "Opciones de cookies",
      body: "Google Analytics se carga en cada visita. En el EEE, el Reino Unido y Suiza, las cookies de analítica se guardan solo después de Aceptar, y antes solo se envían mediciones sin cookies. En otros lugares la analítica está activa salvo que rechace. Cloudflare Web Analytics (sin cookies) funciona igual. ",
      privacy: "Política de privacidad",
      href: "/privacy/#google-analytics-es",
      accept: "Aceptar",
      reject: "Rechazar",
      choices: "Opciones de cookies"
    },
    fr: {
      aria: "Choix de cookies",
      body: "Google Analytics se charge à chaque visite. Dans l'EEE, au Royaume-Uni et en Suisse, les cookies d'analytique ne sont déposés qu'après Accepter. Avant cela, seuls des signaux sans cookies sont envoyés. Ailleurs, l'analytique est active sauf si vous refusez. Cloudflare Web Analytics (sans cookies) fonctionne dans tous les cas. ",
      privacy: "Politique de confidentialité",
      href: "/privacy/#google-analytics-fr",
      accept: "Accepter",
      reject: "Refuser",
      choices: "Choix de cookies"
    },
    de: {
      aria: "Cookie-Auswahl",
      body: "Google Analytics wird bei jedem Besuch geladen. Im EWR, im Vereinigten Königreich und in der Schweiz werden Cookies für die Analyse erst nach Akzeptieren gesetzt. Davor werden nur Aufrufe ohne Cookies gesendet. Anderswo ist die Analyse an, bis Sie ablehnen. Cloudflare Web Analytics (ohne Cookies) läuft in jedem Fall. ",
      privacy: "Datenschutzerklärung",
      href: "/privacy/#google-analytics-de",
      accept: "Akzeptieren",
      reject: "Ablehnen",
      choices: "Cookie-Auswahl"
    },
    it: {
      aria: "Scelte sui cookie",
      body: "Google Analytics si carica a ogni visita. Nello SEE, nel Regno Unito e in Svizzera, i cookie di analisi sono impostati solo dopo Accetta. Prima vengono inviati solo ping senza cookie. Altrove l'analisi è attiva, salvo un rifiuto. Cloudflare Web Analytics (senza cookie) funziona in ogni caso. ",
      privacy: "Informativa sulla privacy",
      href: "/privacy/#google-analytics-it",
      accept: "Accetta",
      reject: "Rifiuta",
      choices: "Scelte sui cookie"
    },
    pl: {
      aria: "Ustawienia cookies",
      body: "Google Analytics ładuje się przy każdej wizycie. W EOG, Wielkiej Brytanii i Szwajcarii pliki cookie analityki są ustawiane dopiero po Akceptuj. Wcześniej wysyłane są tylko sygnały bez plików cookie. Gdzie indziej analityka jest włączona, chyba że odrzucisz. Cloudflare Web Analytics (bez plików cookie) działa zawsze. ",
      privacy: "Polityka prywatności",
      href: "/privacy/#google-analytics-pl",
      accept: "Akceptuj",
      reject: "Odrzuć",
      choices: "Ustawienia cookies"
    },
    pt: {
      aria: "Opções de cookies",
      body: "O Google Analytics carrega em cada visita. No EEE, no Reino Unido e na Suíça, os cookies de analítica só são definidos depois de Aceitar. Antes disso só são enviados sinais sem cookies. Nos outros lugares a analítica fica ativa, salvo se recusar. O Cloudflare Web Analytics (sem cookies) funciona de qualquer forma. ",
      privacy: "Política de privacidade",
      href: "/privacy/#google-analytics",
      accept: "Aceitar",
      reject: "Recusar",
      choices: "Opções de cookies"
    },
    he: {
      aria: "בחירת עוגיות",
      body: "Google Analytics נטען בכל ביקור. באזור הכלכלי האירופי, בבריטניה ובשווייץ עוגיות האנליטיקה נשמרות רק אחרי אישור. לפני כן נשלחים רק אותות בלי עוגיות. במקומות אחרים האנליטיקה פעילה, אלא אם דוחים. Cloudflare Web Analytics (בלי עוגיות) פועל בכל מקרה. ",
      privacy: "מדיניות פרטיות",
      href: "/privacy/#google-analytics",
      accept: "אישור",
      reject: "דחייה",
      choices: "בחירת עוגיות"
    },
    sr: {
      aria: "Izbor kolačića",
      body: "Google Analytics se učitava pri svakoj poseti. U EEP, Ujedinjenom Kraljevstvu i Švajcarskoj kolačići analitike se postavljaju tek posle Prihvati. Pre toga šalju se samo signali bez kolačića. Na drugim mestima analitika je uključena, osim ako odbijete. Cloudflare Web Analytics (bez kolačića) radi u svakom slučaju. ",
      privacy: "Politika privatnosti",
      href: "/privacy/#google-analytics",
      accept: "Prihvati",
      reject: "Odbij",
      choices: "Izbor kolačića"
    },
    et: {
      aria: "Küpsiste valik",
      body: "Google Analytics laaditakse igal külastusel. EMPs, Ühendkuningriigis ja Šveitsis seatakse analüütikaküpsised alles pärast nuppu Nõustun. Enne seda saadetakse ainult küpsisteta signaalid. Mujal on analüütika sees, kuni keeldute. Cloudflare Web Analytics (küpsisteta) töötab igal juhul. ",
      privacy: "Privaatsus",
      href: "/privacy/#google-analytics",
      accept: "Nõustun",
      reject: "Keeldun",
      choices: "Küpsiste valik"
    },
    nl: {
      aria: "Cookiekeuze",
      body: "Google Analytics laadt bij elk bezoek. In de EER, het Verenigd Koninkrijk en Zwitserland worden analysecookies pas na Akkoord geplaatst. Daarvoor worden alleen cookieloze pings verstuurd. Elders staat analyse aan, tenzij u weigert. Cloudflare Web Analytics (zonder cookies) werkt hoe dan ook. ",
      privacy: "Privacy",
      href: "/privacy/#google-analytics",
      accept: "Akkoord",
      reject: "Weigeren",
      choices: "Cookiekeuze"
    },
    fi: {
      aria: "Evästevalinta",
      body: "Google Analytics latautuu joka käynnillä. ETA-alueella, Yhdistyneessä kuningaskunnassa ja Sveitsissä analytiikkaevästeet asetetaan vasta Hyväksy-painikkeen jälkeen. Sitä ennen lähetetään vain evästeettömiä pingejä. Muualla analytiikka on päällä, ellette hylkää. Cloudflare Web Analytics (ilman evästeitä) toimii joka tapauksessa. ",
      privacy: "Tietosuoja",
      href: "/privacy/#google-analytics",
      accept: "Hyväksy",
      reject: "Hylkää",
      choices: "Evästevalinta"
    },
    bg: {
      aria: "Избор за бисквитки",
      body: "Google Analytics се зарежда при всяко посещение. В ЕИП, Обединеното кралство и Швейцария бисквитките за анализ се задават само след Приемам. Преди това се изпращат само сигнали без бисквитки. На други места анализът е включен, освен ако откажете. Cloudflare Web Analytics (без бисквитки) работи и в двата случая. ",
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
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag.apply(null, arguments);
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
    if (v === "denied") {
      gtagSafe("consent", "update", { analytics_storage: "denied" });
      clearGaCookies();
    } else {
      gtagSafe("consent", "update", { analytics_storage: "granted" });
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
  function init() {
    if (isInstantRedirect()) return;
    ensureFooterControl();
    var v = read();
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
    if (v === "granted" || v === "denied") return;
    if (isInstantRedirect()) return;
    show(false, true);
  }
  if (document.body) early();
  else document.addEventListener("DOMContentLoaded", early);
  if (document.readyState === "complete") boot();
  else window.addEventListener("load", boot);
})();
