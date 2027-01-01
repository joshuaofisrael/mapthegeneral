import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CookieChoicesButton, GA_MEASUREMENT_ID } from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { LegalCopyrightNotice } from "@/components/LegalCopyrightNotice";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/legal-entity";
import { FORMSUBMIT_PRIVACY, FORMSUBMIT_URL } from "@/components/ContactForm";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.name}. ${SITE.legalName} is the controller. No accounts. Analytics and ads follow the choices on this page.`,
  path: "/privacy",
});

const GITHUB_PAGES_DATA =
  "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection";
const GITHUB_PRIVACY = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";
const GOOGLE_OPTOUT = "https://tools.google.com/dlpage/gaoptout";
const GOOGLE_ANALYTICS_COOKIES = "https://support.google.com/analytics/answer/11397207";
const GOOGLE_DATA_PRIVACY = "https://support.google.com/analytics/answer/6004245";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Privacy" }]} />
      <PageHeader
        eyebrow="Last updated 1 January 2027"
        title="Privacy Policy"
        lede={`How ${SITE.legalName} handles information on ${SITE.name}.`}
      />
      <div className="prose-legal">
        <p>
          This policy explains what information is involved when you visit {SITE.name} ({SITE.url}).
          The site is operated by {SITE.legalName}, a {SITE.entityType}. Business address:{" "}
          {SITE.location}. {SITE.name} is a static informational website. It has no user accounts, no
          comments, and no payments on this site. Sponsorship and other paid work are quote requests only: the visitor submits details, and we reply by email with a price and handle payment manually by invoice. It offers an optional email sign-up for election results, described under Election results email updates. Its contact form and quote-request form are processed by FormSubmit.
          It may show advertisements through Ezoic. Ezoic and its partners, including Google, may use
          cookies for those ads, as described under Advertising. Visit counts use cookieless Cloudflare Web
          Analytics. Google Analytics 4 loads only after you accept analytics cookies, as described
          under Google Analytics.
        </p>
        <h2 id="election-updates">Election results email updates</h2>
        <p>
          Some pages offer an optional “Get final results for your state by email” form. If you submit
          it, we store your email address, the state you choose (optional), which of our sites you
          signed up on, the time, and a record of your consent. We use it only to email election
          results and updates from {SITE.name} and its sister site Map the Midterms. The list is stored
          in a Cloudflare D1 database operated by {SITE.legalName}; it is not sold or shared with
          advertisers. Every email includes a way to unsubscribe, and you can also ask us to delete
          your address through the <Link href="/contact/">contact form</Link>.
        </p>

        <h2>Who is responsible</h2>
        <p>
          {SITE.brandNote} {SITE.legalName} is the data controller for personal information it
          collects through {SITE.name}. Privacy requests, including requests to access, correct, or
          delete information, go through the <Link href="/contact/">contact page</Link>.
        </p>
        <h2>What the site collects</h2>
        <ul>
          <li>Search runs in your browser against a file shipped with the site. We do not run a search server.</li>
          <li>
            If you submit the search form, the words you typed are placed in the page address. The
            host receives that address in the ordinary request log. We do not receive a separate copy.
          </li>
          <li>Hosting: GitHub Pages keeps security logs, including IP addresses, under GitHub’s own policy.</li>
          <li>Messages you choose to send us by email, through the contact form, or through the quote-request form (delivered by FormSubmit).</li>
          <li>Visit counts: the site uses Cloudflare Web Analytics, which is cookieless and counts page views without setting cookies or using local storage.</li>
          <li>Analytics, only if you click Accept: Google Analytics cookies and usage data, as described below.</li>
          <li>Advertising: Ezoic loads its ad and analytics scripts on every page, and its partners, including Google, may set cookies when ads are served. See Advertising below.</li>
        </ul>
        <h2>What we do not collect</h2>
        <ul>
          <li>We do not set our own cookies. The analytics choice is kept in this browser’s local storage and is not a tracking cookie. Google Analytics cookies are set only if you click Accept.</li>
          <li>We do not use social-media pixels, or any advertising network other than Ezoic. Google Analytics is not loaded unless you click Accept.</li>
          <li>We do not collect national identity numbers, voter numbers, or ballot images.</li>
          <li>We do not sell personal information.</li>
        </ul>
        <h2>Hosting</h2>
        <p>
          The site is hosted on GitHub Pages. GitHub states that a visitor’s IP address is logged for
          security purposes. See{" "}
          <a href={GITHUB_PAGES_DATA} rel="noopener noreferrer">GitHub Pages data collection</a> and the{" "}
          <a href={GITHUB_PRIVACY} rel="noopener noreferrer">GitHub General Privacy Statement</a>. We do
          not receive those logs for marketing.
        </p>
        <h2>Fonts and links</h2>
        <p>
          Fonts are served from this website. The site does not embed third-party frames. Links to
          official election offices leave {SITE.name}, and those sites have their own policies.
        </p>
        <h2>Messages you send us</h2>
        <p>
          If you write through the <Link href="/contact/">contact page</Link> or the{" "}
          <Link href="/quote/">quote request</Link> form, we receive whatever you include so we can
          reply. Please do not send identity documents or ballot photos. Those forms are delivered by
          FormSubmit, described below. A message that reaches us by email is delivered through Google,
          which processes it under its own terms. The site does not publish a personal email address.
          The site does not take payment cards or run an online checkout.
        </p>
        <h2 id="contact-form">Contact form (FormSubmit)</h2>
        <p>
          The form on the <Link href="/contact/">contact page</Link> is processed by{" "}
          <a href={FORMSUBMIT_URL} rel="noopener noreferrer">FormSubmit</a> (formsubmit.co), a
          third-party form service. When you submit it, your name, email address, message, and the
          page you were reporting (if any) are sent to FormSubmit, which delivers them to{" "}
          {SITE.legalName} so the message can be read and answered. FormSubmit may show a spam check (captcha) and
          processes submissions under its own{" "}
          <a href={FORMSUBMIT_PRIVACY} rel="noopener noreferrer">privacy policy</a>. We use what you
          send only to reply or keep an ordinary business record, and we never add you to a mailing
          list. The form is how you reach us. The site does not publish a personal email address.
        </p>
        <h2 id="quote-form">Quote request form (FormSubmit)</h2>
        <p>
          The form on the <Link href="/quote/">quote page</Link> and on{" "}
          <Link href="/advertise/">advertise</Link> is also processed by{" "}
          <a href={FORMSUBMIT_URL} rel="noopener noreferrer">FormSubmit</a>. When you submit it, your
          name, email address, what you want, notes, and the required quote-request acknowledgement
          are sent to FormSubmit, which delivers them to {SITE.legalName}. A submission is a request
          for a price quote only. No payment is taken on this site. If you accept an emailed quote,
          payment is arranged manually by invoice off this site. FormSubmit’s{" "}
          <a href={FORMSUBMIT_PRIVACY} rel="noopener noreferrer">privacy policy</a> applies to the
          delivery of that message. We use what you send only to reply with a quote or keep an
          ordinary business record, and we never add you to a mailing list from that form alone.
        </p>
        <h2>Retention</h2>
        <p>
          We keep emails, contact form messages, and quote-request messages for as long as needed to respond and for ordinary business records. Google
          keeps Google Analytics data under the retention setting in our Google Analytics account (no longer than 14
          months for user-level data). GitHub keeps its security logs under its own practices.
        </p>
        <h2 id="google-analytics">Analytics: Google Analytics (only with your consent)</h2>
        <p>
          The site also uses Google Analytics 4 (measurement ID {GA_MEASUREMENT_ID}), a service of
          Google LLC, to count visits and understand which pages are useful. The Google Analytics
          script is not on the page until you click Accept. That choice is this site’s consent
          script. Advertising and analytics storage for that tag start denied. When you first visit,
          a banner asks whether you accept analytics cookies. This analytics banner does not replace
          the advertising consent message described under Advertising.
        </p>
        <ul>
          <li>
            If you click <strong>Accept</strong>, the site loads the Google tag and Google Analytics
            may set first-party cookies named <code>_ga</code> and <code>_ga_*</code> (Google says
            these last up to two years) to recognize your browser across visits to this site. See{" "}
            <a href={GOOGLE_ANALYTICS_COOKIES} rel="noopener noreferrer">
              Google’s description of these cookies
            </a>
            .
          </li>
          <li>
            If you click <strong>Reject</strong>, or make no choice, the Google script is not
            loaded and Google Analytics cookies are not set. We do not send Google a cookieless
            pageview in that case.
          </li>
          <li>
            When enabled, Google Analytics collects information such as the pages you view, how
            you arrived (for example, the referring site or search), approximate location (city
            or region derived from your IP address), device, browser, operating system, screen
            size, language, and interactions such as clicks and scrolling. Google says Google
            Analytics 4 does not log or store IP addresses (see{" "}
            <a href={GOOGLE_DATA_PRIVACY} rel="noopener noreferrer">
              Google Analytics data privacy
            </a>
            ).
          </li>
          <li>
            We have turned off Google signals and ad personalization for Google Analytics. That
            tag’s advertising consent signals stay denied, and we do not use Google Analytics data
            for advertising. The analytics choice does not replace Google’s advertising consent
            message.
          </li>
        </ul>
        <p>
          Google processes this data as a service provider. Data may be processed in the United
          States and other countries where Google operates.
        </p>
        <p>
          <strong>How to opt out.</strong> You can change your choice at any time with the{" "}
          <CookieChoicesButton /> control in the footer of every page; choosing Reject stops Google
          Analytics cookies and removes any <code>_ga</code> cookies set on this site. Your choice
          is remembered in your browser’s local storage (key <code>mtg-analytics-consent</code>),
          not in a cookie. You can also install the{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            Google Analytics Opt-out Browser Add-on
          </a>{" "}
          (<a href={GOOGLE_OPTOUT} rel="noopener noreferrer">https://tools.google.com/dlpage/gaoptout</a>
          ), or block or delete cookies in your browser settings. The site works the same either way.
        </p>
        <h2 id="advertising">Advertising</h2>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits
          to this website or other websites. Google&apos;s use of advertising cookies enables it and its
          partners to serve ads to you based on your visit to this site and/or other sites on the Internet. You
          may opt out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>, or opt out
          of some third-party vendors&apos; use of cookies at{" "}
          <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer">www.aboutads.info/choices</a>.
        </p>
        <p>
          {SITE.name} may show advertisements provided through Ezoic. Google and other advertising
          partners may use cookies to serve and measure ads on this site. Google describes that use at{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . You can manage ads in your Google account at{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          Advertising cookies for visitors in the European Economic Area, the United Kingdom and
          Switzerland require a Google-certified consent management platform. The separate analytics
          Accept/Reject banner is not advertising consent. Advertising must not be enabled in these
          regions without the certified advertising message being configured and published.
        </p>
        <p>
          {SITE.name} also loads scripts from Ezoic Inc. (ezojs.com, ezoicanalytics.com) on every page.
          Ezoic may use cookies and similar technologies to serve, measure and improve ads. Ezoic’s
          own consent pop-up is not loaded by this site. Ezoic must use the certified advertising
          consent signal before serving ads in regions requiring consent. Ezoic’s privacy policy is at{" "}
          <a href="https://www.ezoic.com/privacy-policy/" rel="noopener noreferrer">
            https://www.ezoic.com/privacy-policy/
          </a>
          .
        </p>
        <h3 id="ezoic">Ezoic and its partners</h3>
        <p>
          Ezoic Inc. and its advertising partners may use first- and third-party cookies, tags, pixels
          and similar technologies on this site to serve ads, measure them, limit how often they
          repeat, and detect invalid traffic. You can refuse or withdraw advertising consent in the
          certified advertising message, when displayed, and manage personalized ads through Google’s
          ad settings. You can also opt out of participating third-party personalized advertising at{' '}
          <a href="https://www.aboutads.info/choices/" rel="noopener noreferrer">YourAdChoices</a>{' '}
          or <a href="https://www.youronlinechoices.com/" rel="noopener noreferrer">Your Online Choices</a>.
          Browser settings can block or delete third-party cookies; opting out does not necessarily stop
          all advertisements. Ezoic’s partner disclosure, when available, follows.
        </p>
        <span id="ezoic-privacy-policy-embed"></span>
        <h3 id="ad-partners">Third-party advertising partners</h3>
        <p>
          The advertising partner this site uses is Ezoic, described above. {SITE.name} may
          also work with Mediavine, Inc. as an advertising partner in future. Mediavine ads are not running on this
          site today; if that changes, this section will be updated before they start. Mediavine’s privacy notices
          are in its{" "}
          <a href="https://www.mediavine.com/legal-and-privacy-center/" rel="noopener noreferrer">
            Legal and Privacy Center
          </a>
          , and its privacy choices and requests are at{" "}
          <a href="https://privacy.mediavine.com/" rel="noopener noreferrer">
            privacy.mediavine.com
          </a>
          .
        </p>
        <p>
          <strong>Cookies.</strong> Advertising partners may set or read cookies and similar technologies (such as
          pixels, local storage and device identifiers) when ads load, to serve ads, limit how often they repeat,
          measure them, and detect fraud and invalid traffic.
        </p>
        <p>
          <strong>Personalised and non-personalised ads.</strong> Personalised ads use information about your
          browsing on this and other sites to choose ads. Non-personalised ads are chosen from context, such as the
          page you are reading and your approximate location, but partners may still use cookies for frequency
          capping, measurement and fraud prevention. Where consent is required and not given, only
          non-personalised or limited ads may be shown.
        </p>
        <p>
          <strong>Data shared with ad partners.</strong> When an ad loads, your browser sends the partner
          information such as your IP address, browser and device type, the page URL and referrer, the time,
          cookie or device identifiers, and your consent choices. Partners may share it with their own ad-tech
          partners to run ad auctions. This site does not give advertisers your email address, contact-form
          messages or sign-up details.
        </p>
        <p>
          <strong>Opt-out links.</strong> Google ad settings:{" "}
          <a href="https://adssettings.google.com/" rel="noopener noreferrer">adssettings.google.com</a>. Digital
          Advertising Alliance (US):{" "}
          <a href="https://optout.aboutads.info/" rel="noopener noreferrer">optout.aboutads.info</a>. Network
          Advertising Initiative:{" "}
          <a href="https://optout.networkadvertising.org/" rel="noopener noreferrer">
            optout.networkadvertising.org
          </a>
          . European Interactive Digital Advertising Alliance (EU/UK):{" "}
          <a href="https://www.youronlinechoices.eu/" rel="noopener noreferrer">youronlinechoices.eu</a>.
          Mediavine:{" "}
          <a href="https://privacy.mediavine.com/" rel="noopener noreferrer">privacy.mediavine.com</a>. Opting
          out works per browser and device, and you will still see ads, but they will be less personalised.
        </p>
        <p>
          <strong>US state privacy rights.</strong> If you live in a US state with a consumer privacy law (such
          as California, Colorado, Connecticut, Virginia, Utah, Texas or Oregon), you may have the right to know
          what personal information is collected, to access, correct or delete it, and to opt out of the sale or
          sharing of personal information for targeted (cross-context behavioural) advertising. Ad cookies set by
          partners may count as a sale or sharing under some of these laws. You can opt out through the links
          above, or ask us through the{" "}
          <Link href="/contact/">contact page</Link>. We will not treat you differently for using these rights.
        </p>
        <p>
          <strong>EU, EEA, UK and Switzerland.</strong> This site’s consent settings start with advertising and
          analytics storage denied, and they are unchanged by this section. Personalised ads and non-essential advertising cookies are used only after consent
          through the certified advertising consent message, when it is displayed, and you can withdraw consent at
          any time. The legal basis for those cookies is your consent. You also have rights of access,
          rectification, erasure, restriction, objection and portability, and the right to complain to your data
          protection authority.
        </p>
        <p>
          Questions about advertising or this policy go through the <Link href="/contact/">contact page</Link>.
          The <Link href="/advertising/">advertising disclosure</Link> says that ads are from Ezoic,
          that the site does not sell political advertising or endorsements, and that it has no
          affiliate links.
        </p>
        <h2>Publicidad</h2>
        <p>
          {SITE.name} puede mostrar anuncios a través de Ezoic. Google y otros socios publicitarios
          pueden usar cookies para mostrar y medir anuncios en este sitio. Google describe ese uso en{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . La configuración de anuncios de Google está en{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          En el Espacio Económico Europeo, el Reino Unido y Suiza, los anuncios que usan cookies requieren una plataforma de consentimiento certificada por Google. El aviso de analítica no es consentimiento publicitario. No se deben activar anuncios en esas regiones sin configurar y publicar el mensaje certificado.
        </p>
        <h2 id="google-analytics-es">Analítica: Google Analytics (solo con su consentimiento)</h2>
        <p>
          El sitio también usa Google Analytics 4 (identificador de medición {GA_MEASUREMENT_ID}), un
          servicio de Google LLC, para contar visitas y ver qué páginas son útiles. El script de
          Google Analytics no está en la página hasta que pulsa Aceptar. Esa elección la hace el
          script de consentimiento de este sitio. El almacenamiento de publicidad y de analítica de
          esa etiqueta empieza denegado. En la primera visita, un aviso pregunta si acepta las
          cookies de analítica. Este aviso no sustituye el mensaje de consentimiento publicitario
          descrito en Publicidad.
        </p>
        <p>
          Si pulsa <strong>Aceptar</strong>, el sitio carga la etiqueta de Google y Google Analytics
          puede guardar cookies propias llamadas <code>_ga</code> y <code>_ga_*</code> (Google indica
          que duran hasta dos años). Si pulsa <strong>Rechazar</strong>, o no elige, el script de
          Google no se carga y no enviamos una vista de página sin cookies. Las señales de Google y
          la personalización de anuncios están desactivadas para Google Analytics. No usamos esos
          datos para publicidad.
        </p>
        <p>
          <strong>Cómo rechazarla.</strong> Puede cambiar la elección en cualquier momento con el
          control de opciones de cookies en el pie de cada página. Rechazar detiene las cookies de
          Google Analytics y borra las cookies <code>_ga</code> de este sitio. La elección se guarda
          en el almacenamiento local del navegador (clave <code>mtg-analytics-consent</code>), no en
          una cookie. También puede instalar el complemento de inhabilitación en{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            https://tools.google.com/dlpage/gaoptout
          </a>{" "}
          o bloquear las cookies en el navegador. El sitio funciona igual.
        </p>
        <h2>Werbung</h2>
        <p>
          {SITE.name} kann Anzeigen über Ezoic zeigen. Google und andere Werbepartner können
          Cookies verwenden, um Anzeigen auf dieser Website auszuliefern und zu messen. Google
          beschreibt das unter{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . Die Google-Anzeigeneinstellungen sind unter{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz erfordern Werbe-Cookies eine von Google zertifizierte Einwilligungsplattform. Das Analyse-Banner ist keine Werbe-Einwilligung. Werbung darf dort erst nach Einrichtung und Veröffentlichung der zertifizierten Meldung aktiviert werden.
        </p>
        <h2 id="google-analytics-de">Analyse: Google Analytics (nur mit Ihrer Einwilligung)</h2>
        <p>
          Die Website nutzt außerdem Google Analytics 4 (Mess-ID {GA_MEASUREMENT_ID}), einen Dienst
          von Google LLC, um Besuche zu zählen und zu sehen, welche Seiten nützlich sind. Das Skript
          von Google Analytics ist erst auf der Seite, wenn Sie auf Akzeptieren klicken. Diese Wahl
          trifft das Einwilligungsskript dieser Website. Werbe- und Analyse-Speicher für dieses Tag
          starten auf abgelehnt. Beim ersten Besuch fragt ein Hinweis, ob Sie Analyse-Cookies
          akzeptieren. Dieser Hinweis ersetzt nicht die Werbe-Einwilligung, die unter Werbung
          beschrieben ist.
        </p>
        <p>
          Wenn Sie <strong>Akzeptieren</strong> wählen, lädt die Website das Google-Tag, und Google
          Analytics kann eigene Cookies namens <code>_ga</code> und <code>_ga_*</code> setzen (Google
          nennt eine Dauer von bis zu zwei Jahren). Wenn Sie <strong>Ablehnen</strong> wählen oder
          keine Wahl treffen, wird das Google-Skript nicht geladen und es wird kein Seitenaufruf ohne
          Cookies gesendet. Google-Signale und Anzeigenpersonalisierung sind für Google Analytics
          ausgeschaltet. Diese Daten werden nicht für Werbung verwendet.
        </p>
        <p>
          <strong>Widerspruch.</strong> Sie können die Wahl jederzeit über die Cookie-Auswahl in der
          Fußzeile jeder Seite ändern. Ablehnen stoppt die Google-Analytics-Cookies und löscht auf
          dieser Website gesetzte <code>_ga</code>-Cookies. Die Wahl steht im lokalen Speicher des
          Browsers (Schlüssel <code>mtg-analytics-consent</code>), nicht in einem Cookie. Sie können
          auch das Browser-Add-on unter{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            https://tools.google.com/dlpage/gaoptout
          </a>{" "}
          installieren oder Cookies im Browser blockieren. Die Website funktioniert genauso.
        </p>
        <h2>Publicité</h2>
        <p>
          {SITE.name} peut afficher des annonces fournies par Ezoic. Google et d’autres
          partenaires publicitaires peuvent utiliser des cookies pour diffuser et mesurer des annonces
          sur ce site. Google décrit cet usage sur{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . Les paramètres des annonces Google sont sur{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          Dans l’Espace économique européen, au Royaume-Uni et en Suisse, les cookies publicitaires nécessitent une plateforme de consentement certifiée par Google. Le bandeau analytique ne constitue pas un consentement publicitaire. La publicité ne doit pas être activée dans ces régions sans configurer et publier le message certifié.
        </p>
        <h2 id="google-analytics-fr">Analytique : Google Analytics (uniquement avec votre consentement)</h2>
        <p>
          Le site utilise aussi Google Analytics 4 (identifiant de mesure {GA_MEASUREMENT_ID}), un
          service de Google LLC, pour compter les visites et voir quelles pages sont utiles. Le
          script Google Analytics n’est pas sur la page tant que vous n’avez pas cliqué sur Accepter.
          Ce choix est fait par le script de consentement de ce site. Le stockage publicitaire et
          analytique de cette balise commence refusé. À la première visite, un bandeau demande si
          vous acceptez les cookies d’analytique. Ce bandeau ne remplace pas le message de
          consentement publicitaire décrit sous Publicité.
        </p>
        <p>
          Si vous cliquez sur <strong>Accepter</strong>, le site charge la balise Google et Google
          Analytics peut déposer des cookies internes nommés <code>_ga</code> et <code>_ga_*</code>{" "}
          (Google indique une durée allant jusqu’à deux ans). Si vous cliquez sur <strong>Refuser</strong>,
          ou si vous ne choisissez pas, le script Google n’est pas chargé et aucune page vue sans
          cookies n’est envoyée. Les signaux Google et la personnalisation des annonces sont
          désactivés pour Google Analytics. Ces données ne servent pas à la publicité.
        </p>
        <p>
          <strong>Comment refuser.</strong> Vous pouvez changer votre choix à tout moment avec le
          contrôle des cookies dans le pied de chaque page. Refuser arrête les cookies Google
          Analytics et supprime les cookies <code>_ga</code> déposés sur ce site. Le choix est
          mémorisé dans le stockage local du navigateur (clé <code>mtg-analytics-consent</code>), pas
          dans un cookie. Vous pouvez aussi installer le module de désactivation à{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            https://tools.google.com/dlpage/gaoptout
          </a>{" "}
          ou bloquer les cookies dans le navigateur. Le site fonctionne de la même façon.
        </p>
        <h2>Pubblicità</h2>
        <p>
          {SITE.name} può mostrare annunci tramite Ezoic. Google e altri partner pubblicitari
          possono usare cookie per erogare e misurare gli annunci su questo sito. Google descrive
          questo uso su{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . Le impostazioni degli annunci Google sono su{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          Nello Spazio economico europeo, nel Regno Unito e in Svizzera, i cookie pubblicitari richiedono una piattaforma di consenso certificata da Google. Il banner di analisi non è un consenso pubblicitario. La pubblicità non deve essere attivata in queste regioni senza configurare e pubblicare il messaggio certificato.
        </p>
        <h2 id="google-analytics-it">Analisi: Google Analytics (solo con il tuo consenso)</h2>
        <p>
          Il sito usa anche Google Analytics 4 (ID misurazione {GA_MEASUREMENT_ID}), un servizio di
          Google LLC, per contare le visite e capire quali pagine sono utili. Lo script di Google
          Analytics non è nella pagina finché non clicchi Accetta. Questa scelta la fa lo script di
          consenso di questo sito. L’archiviazione pubblicitaria e analitica di quel tag parte come
          negata. Alla prima visita, un avviso chiede se accetti i cookie di analisi. Questo avviso
          non sostituisce il messaggio di consenso pubblicitario descritto in Pubblicità.
        </p>
        <p>
          Se clicchi <strong>Accetta</strong>, il sito carica il tag di Google e Google Analytics può
          impostare cookie proprietari chiamati <code>_ga</code> e <code>_ga_*</code> (Google indica
          una durata fino a due anni). Se clicchi <strong>Rifiuta</strong>, o non scegli, lo script
          di Google non viene caricato e non inviamo una visualizzazione di pagina senza cookie. I
          segnali Google e la personalizzazione degli annunci sono disattivati per Google Analytics.
          Non usiamo questi dati per la pubblicità.
        </p>
        <p>
          <strong>Come rifiutare.</strong> Puoi cambiare la scelta in qualsiasi momento con il
          controllo dei cookie nel piè di ogni pagina. Rifiuta ferma i cookie di Google Analytics e
          cancella i cookie <code>_ga</code> impostati su questo sito. La scelta resta nella memoria
          locale del browser (chiave <code>mtg-analytics-consent</code>), non in un cookie. Puoi anche
          installare il componente aggiuntivo di disattivazione su{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            https://tools.google.com/dlpage/gaoptout
          </a>{" "}
          oppure bloccare i cookie nel browser. Il sito funziona allo stesso modo.
        </p>
        <h2>Reklama</h2>
        <p>
          {SITE.name} może wyświetlać reklamy przez Ezoic. Google i inni partnerzy reklamowi mogą
          używać plików cookie, aby wyświetlać i mierzyć reklamy na tej stronie. Google opisuje to
          użycie na stronie{" "}
          <a href="https://policies.google.com/technologies/partner-sites" rel="noopener noreferrer">
            https://policies.google.com/technologies/partner-sites
          </a>
          . Ustawienia reklam Google są na stronie{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener noreferrer">
            https://www.google.com/settings/ads
          </a>
          .
        </p>
        <p>
          W Europejskim Obszarze Gospodarczym, Wielkiej Brytanii i Szwajcarii reklamowe pliki cookie wymagają platformy zgody certyfikowanej przez Google. Baner analityczny nie jest zgodą na reklamy. Reklam nie należy tam uruchamiać bez skonfigurowania i opublikowania certyfikowanego komunikatu.
        </p>
        <h2 id="google-analytics-pl">Analityka: Google Analytics (tylko za zgodą)</h2>
        <p>
          Serwis używa także Google Analytics 4 (identyfikator pomiaru {GA_MEASUREMENT_ID}), usługi
          Google LLC, aby liczyć odwiedziny i sprawdzać, które strony są przydatne. Skrypt Google
          Analytics nie jest na stronie, dopóki nie klikniesz Akceptuj. Tego wyboru dokonuje skrypt
          zgody tego serwisu. Przechowywanie danych reklamowych i analitycznych dla tego tagu startuje
          jako odrzucone. Przy pierwszej wizycie baner pyta, czy akceptujesz pliki cookie analityki.
          Ten baner nie zastępuje komunikatu zgody reklamowej opisanego w części Reklama.
        </p>
        <p>
          Po kliknięciu <strong>Akceptuj</strong> serwis ładuje tag Google, a Google Analytics może
          ustawić własne pliki cookie <code>_ga</code> i <code>_ga_*</code> (Google podaje czas do
          dwóch lat). Po kliknięciu <strong>Odrzuć</strong> albo bez wyboru skrypt Google nie jest
          ładowany i nie wysyłamy odsłony bez plików cookie. Sygnały Google i personalizacja reklam są
          wyłączone dla Google Analytics. Tych danych nie używamy do reklam.
        </p>
        <p>
          <strong>Jak zrezygnować.</strong> Wybór można zmienić w każdej chwili linkiem ustawień
          cookies w stopce każdej strony. Odrzucenie zatrzymuje pliki cookie Google Analytics i usuwa
          pliki <code>_ga</code> ustawione na tej stronie. Wybór jest pamiętany w pamięci lokalnej
          przeglądarki (klucz <code>mtg-analytics-consent</code>), nie w pliku cookie. Można też
          zainstalować dodatek wyłączający Google Analytics ze strony{" "}
          <a href={GOOGLE_OPTOUT} rel="noopener noreferrer">
            https://tools.google.com/dlpage/gaoptout
          </a>{" "}
          albo zablokować pliki cookie w przeglądarce. Serwis działa tak samo.
        </p>
        <h2>European Economic Area, including Spain, and the United Kingdom</h2>
        <p>
          If the EU or UK General Data Protection Regulation applies to you, {SITE.legalName} is the
          controller for personal information we process, such as contact form messages you send us. The legal basis
          is our legitimate interest in answering that message and in publishing a free information
          site, and your decision to write to us. For Google Analytics, the legal basis is your consent,
          which you give by clicking Accept and can withdraw through the cookie-choices control in the
          footer. Hosting logs are processed by GitHub, and contact and quote-request form messages by FormSubmit. Google
          processes analytics data when you have accepted it. You may ask
          to access, correct, or delete personal information we hold, or object to its use, through the{" "}
          <Link href="/contact/">contact page</Link>. You may complain to a supervisory authority, including the Agencia Española de Protección de
          Datos.
        </p>
        <h2 id="people-named">People named on this site</h2>
        <p>
          Pages name elected officeholders and candidates when an official public source names them,
          with the office, constituency and party or list they stood for. These details come only from official public sources: election
          commissions, parliaments, official gazettes and government registers, each cited on the page.
          {SITE.legalName} publishes them so voters can see who holds or seeks public office. Party
          affiliation is published because the person made it public by standing for election or
          taking office. The site publishes no private addresses, phone numbers, identity numbers,
          dates of birth or photos of private individuals. A person named on the site can ask for a
          correction or object to publication through the <Link href="/contact/">contact page</Link>; a
          correction is made when the official source shows a different fact. Entries change when the
          official source changes.
        </p>
        <h2 id="national-privacy-laws">Other national privacy laws</h2>
        <p>
          Requests under other national laws, including Switzerland’s Federal Act on Data Protection,
          the United Kingdom GDPR, Mexico’s federal personal data law, Canada’s PIPEDA and
          Australia’s Privacy Act 1988, go through the <Link href="/contact/">contact page</Link> and
          are handled the same way. Deletion requests use that form.
        </p>
        <h2>U.S. state privacy rights</h2>
        <p>
          We do not sell personal information, and we do not build our own profile of visitors.
          Google may use cookies for advertising as described under Advertising, including ads that
          Google personalises. A browser privacy signal is separate from the consent choice Google
          shows to visitors in the European Economic Area, the United Kingdom, and Switzerland, and
          from the analytics choice stored in this browser.
        </p>
        <h2>Children</h2>
        <p>
          The site is not directed at children, including children under 13, and we do not knowingly
          collect personal information from children. A parent who believes we have a child’s
          information can ask for it to be deleted through the <Link href="/contact/">contact page</Link>.
        </p>
        <h2>Contact</h2>
        <p>
          {SITE.legalName}, {SITE.location}. <Link href="/contact/">Contact page</Link>. See also the{" "}
          <Link href="/disclaimer/">disclaimer</Link>, <Link href="/terms/">terms of use</Link>, and{" "}
          <Link href="/copyright/">copyright and corrections policy</Link>.
        </p>
      </div>
      <LegalCopyrightNotice />
    </div>
  );
}
