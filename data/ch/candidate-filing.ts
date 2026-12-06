import { CANTONS } from "./cantons";
import { sourceById } from "./sources";
import type { ChLang } from "./types";
import { ui } from "./ui";

/**
 * Filing rules for the National Council renewal of 24 October 2027.
 * Read on 6 December 2026 from the Federal Council circular of 28 October
 * 2026 (BBl 2026 2919) and the Federal Chancellery guide of the same day.
 * No candidate names. Per canton filing Mondays are not in those texts.
 */

/** Mondays the guide's timetable calculates. Empty until a cantonal notice is read. */
export const FILING_MONDAYS = ["2027-08-02", "2027-08-09", "2027-08-16", "2027-08-23", "2027-08-30"] as const;

/**
 * ISO date for a canton once the Federal Chancellery list of cantonal filing
 * Mondays has been read. Leave a canton out until that notice is read.
 * Values must be one of FILING_MONDAYS. Do not guess.
 */
export const CANTON_FILING_MONDAYS: Partial<Record<string, (typeof FILING_MONDAYS)[number]>> = {};

/** Signature minimums from table 2 of the circular. Proportional cantons only. */
export const PROPORTIONAL_QUORUMS: { abbr: string; signatures: number }[] = [
  { abbr: "ZH", signatures: 400 },
  { abbr: "BE", signatures: 400 },
  { abbr: "LU", signatures: 100 },
  { abbr: "SZ", signatures: 100 },
  { abbr: "ZG", signatures: 100 },
  { abbr: "FR", signatures: 100 },
  { abbr: "SO", signatures: 100 },
  { abbr: "BS", signatures: 100 },
  { abbr: "BL", signatures: 100 },
  { abbr: "SH", signatures: 100 },
  { abbr: "SG", signatures: 200 },
  { abbr: "GR", signatures: 100 },
  { abbr: "AG", signatures: 200 },
  { abbr: "TG", signatures: 100 },
  { abbr: "TI", signatures: 100 },
  { abbr: "VD", signatures: 200 },
  { abbr: "VS", signatures: 100 },
  { abbr: "NE", signatures: 100 },
  { abbr: "GE", signatures: 200 },
  { abbr: "JU", signatures: 100 },
];

export const CANDIDATE_SOURCE_IDS = ["bbl-2026-2919", "bk-leitfaden-2027", "bk-nationalrat-2027", "bk-nationalrat"] as const;

const MONTHS: Record<ChLang, string[]> = {
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  fr: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
  it: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export function proseDate(iso: string, lang: ChLang): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = MONTHS[lang][month - 1];
  if (!name || !day || !year) throw new Error(iso);
  if (lang === "de") return `${day}. ${name} ${year}`;
  if (lang === "it") return `${day} ${name} ${year}`;
  return `${day} ${name} ${year}`;
}

export type FilingSection = { id: string; heading: string; paragraphs: string[] };

export type CandidateFiling = {
  title: string;
  description: string;
  lede: string;
  sections: FilingSection[];
  tableCaption: string;
  cantonHeader: string;
  signatureHeader: string;
};

const PENDING: Record<ChLang, string> = {
  de: "Welchen Montag der einzelne Kanton setzt, steht weder im Kreisschreiben noch im Leitfaden. Die Kantonsregierungen melden der Bundeskanzlei bis zum 1. März 2027 den Montag und ob die Bereinigungsfrist 14 oder 7 Tage beträgt. Der Leitfaden schreibt, dass diese Wahl zu Beginn des zweiten Quartals 2027 feststeht. Diese Seite rät keinen Montag. Sie trägt den veröffentlichten Montag jedes Kantons nach, sobald diese Meldung gelesen ist.",
  fr: "Le lundi retenu par chaque canton ne figure ni dans la circulaire ni dans le guide. Les gouvernements cantonaux le communiquent à la Chancellerie fédérale au plus tard le 1er mars 2027, avec le choix d’un délai de correction de 14 jours ou de 7 jours. Le guide écrit que ce choix sera fixé au début du deuxième trimestre 2027. Cette page ne devine aucun lundi. Elle ajoutera le lundi publié pour chaque canton lorsque cet avis aura été lu.",
  it: "Il lunedì scelto da ciascun cantone non compare né nella circolare né nella guida. I governi cantonali lo comunicano alla Cancelleria federale entro il 1° marzo 2027, insieme alla scelta di un termine di correzione di 14 giorni o di 7 giorni. La guida scrive che questa scelta sarà nota all’inizio del secondo trimestre 2027. Questa pagina non indovina alcun lunedì. Aggiungerà il lunedì pubblicato per ciascun cantone quando quell’avviso sarà stato letto.",
  en: "Neither the circular nor the guide names the Monday each canton has chosen. Cantonal governments tell the Federal Chancellery by 1 March 2027 which Monday their law sets, and whether the correction period is 14 days or 7 days. The guide says that choice will be known at the start of the second quarter of 2027. This page does not guess a Monday. It will add the published Monday for each canton after that notice is read.",
};

function mondayParagraph(lang: ChLang): string {
  const rows = Object.entries(CANTON_FILING_MONDAYS).filter((entry): entry is [string, (typeof FILING_MONDAYS)[number]] => Boolean(entry[1]));
  if (rows.length === 0) return PENDING[lang];
  const bits = rows.map(([abbr, iso]) => {
    const canton = CANTONS.find((item) => item.abbr === abbr);
    if (!canton) throw new Error(abbr);
    return `${canton.article1Name}: ${proseDate(iso, lang)}`;
  });
  const known = bits.join(". ");
  if (lang === "de") return `Gelesene Anmeldeschlüsse. ${known}. Für jeden Kanton ohne Datum auf dieser Liste liegt noch keine gelesene Meldung vor.`;
  if (lang === "fr") return `Délais déjà lus. ${known}. Pour chaque canton absent de cette liste, aucun avis n’a encore été lu.`;
  if (lang === "it") return `Termini già letti. ${known}. Per ogni cantone assente da questo elenco non è stato ancora letto un avviso.`;
  return `Filing days already read. ${known}. For every canton missing from this list, no notice has been read yet.`;
}

const COPY: Record<ChLang, Omit<CandidateFiling, "sections"> & { sections: FilingSection[] }> = {
  de: {
    title: "Kandidaturen, 24. Oktober 2027",
    description: "Fristen für die Nationalratswahlen vom 24. Oktober 2027. Keine Namen. Inoffiziell.",
    lede: "Fristen für die Nationalratswahlen vom 24. Oktober 2027. Diese Seite druckt keine Namen.",
    tableCaption: "Unterschriftenzahlen aus Tabelle 2 des Kreisschreibens vom 28. Oktober 2026. Kantone mit einem Sitz stehen nicht in dieser Tabelle. Die Namen stehen so, wie der deutsche Text sie druckt.",
    cantonHeader: "Kanton",
    signatureHeader: "Unterschriften",
    sections: [],
  },
  fr: {
    title: "Candidatures, 24 octobre 2027",
    description: "Délais pour l’élection du Conseil national du 24 octobre 2027. Aucun nom. Non officiel.",
    lede: "Délais pour l’élection du Conseil national du 24 octobre 2027. Cette page n’imprime aucun nom.",
    tableCaption: "Nombres de signatures du tableau 2 de la circulaire du 28 octobre 2026. Les cantons à un seul siège n’y figurent pas. Les noms sont ceux du texte allemand.",
    cantonHeader: "Canton",
    signatureHeader: "Signatures",
    sections: [],
  },
  it: {
    title: "Candidature, 24 ottobre 2027",
    description: "Termini per l’elezione del Consiglio nazionale del 24 ottobre 2027. Nessun nome. Non ufficiale.",
    lede: "Termini per l’elezione del Consiglio nazionale del 24 ottobre 2027. Questa pagina non stampa nomi.",
    tableCaption: "Numeri di firme della tabella 2 della circolare del 28 ottobre 2026. I cantoni con un solo seggio non vi compaiono. I nomi sono quelli del testo tedesco.",
    cantonHeader: "Cantone",
    signatureHeader: "Firme",
    sections: [],
  },
  en: {
    title: "Switzerland candidates, 24 October 2027",
    description: "Filing rules for the Swiss National Council election of 24 October 2027. No candidate names. Unofficial.",
    lede: "Filing rules for the National Council election of 24 October 2027. This page prints no names.",
    tableCaption: "Signature numbers from table 2 of the circular of 28 October 2026. Cantons with one seat are not in that table. The names are the ones the German text prints.",
    cantonHeader: "Canton",
    signatureHeader: "Signatures",
    sections: [],
  },
};

function sectionsFor(lang: ChLang): FilingSection[] {
  if (lang === "de") {
    return [
      {
        id: "read",
        heading: "Was am 6. Dezember 2026 gelesen wurde",
        paragraphs: [
          "Das Kreisschreiben des Bundesrates vom 28. Oktober 2026 (BBl 2026 2919) ist die Weisung für die Gesamterneuerung des Nationalrates am 24. Oktober 2027. Fedlex nennt als Beschlussdatum den 27. Oktober 2026 und als Publikationsdatum den 29. Oktober 2026. Der Leitfaden der Bundeskanzlei für kandidierende Gruppierungen trägt das Datum 28. Oktober 2026. Beide Texte wurden am 6. Dezember 2026 gelesen. Die 52. Amtsdauer endet mit der Konstituierung des neugewählten Rates am Montag, dem 6. Dezember 2027.",
          "Die Seite der Bundeskanzlei «Nationalratswahlen 2027», veröffentlicht am 28. Oktober 2026 und gelesen am 6. Dezember 2026, nennt den 24. Oktober 2027 und verweist auf das Kreisschreiben, den Leitfaden und das Portal ch.ch/wahlen2027. Sie druckt keine Namen. Die Übersichtsseite «Nationalratswahlen» nennt denselben Wahltag und ebenfalls keine Namen.",
        ],
      },
      {
        id: "deadline",
        heading: "Wann die Wahlvorschläge eintreffen müssen",
        paragraphs: [
          "In den 20 Kantonen mit mehr als einem Sitz wählt der Kanton einen Montag. Das Kreisschreiben setzt diesen Tag frühestens auf den 2. August 2027 und spätestens auf den 30. August 2027. Der Wahlvorschlag muss an diesem Tag bis zum Ende der Bürozeit bei der Kantonsregierung eintreffen. Der Poststempel dieses Tages genügt nicht. Der Leitfaden druckt eine Tabelle für einen Anmeldeschluss am 2. August, am 9. August, am 16. August, am 23. August oder am 30. August 2027.",
          mondayParagraph(lang),
          "Von Bundesrechts wegen müssen alle Wahlvorschläge am zweiten Montag nach dem Anmeldeschluss bereinigt sein. Das kantonale Recht kann diese Frist auf eine Woche verkürzen. Danach darf ein Wahlvorschlag nicht mehr geändert werden. Listenverbindungen können bis zum Ende derselben Frist angemeldet werden.",
        ],
      },
      {
        id: "signatures",
        heading: "Unterschriften",
        paragraphs: [
          "In einem Kanton mit mehr als einem Sitz muss jeder Wahlvorschlag von einer Mindestzahl im Kanton wohnhafter Stimmberechtigter eigenhändig unterzeichnet sein. Keine stimmberechtigte Person darf mehr als einen Wahlvorschlag unterzeichnen. Die Unterschrift kann nach der Einreichung nicht zurückgezogen werden. Das Kreisschreiben druckt diese Zahlen.",
          "Eine Partei muss diese Zahl nicht beibringen, wenn zwei Bedingungen zusammen erfüllt sind. Sie ist bis zum 31. Dezember 2026 im Parteienregister der Bundeskanzlei eingetragen. Im selben Kanton ist sie in der laufenden Amtsdauer im Nationalrat vertreten, oder sie hat bei der Gesamterneuerung vom 22. Oktober 2023 mindestens 3 Prozent der Stimmen erreicht. Sie reicht trotzdem die gültigen Unterschriften aller Kandidierenden sowie der präsidierenden und der geschäftsführenden Person der Kantonalpartei ein. Eine bereits eingetragene Partei behält diese Erleichterung nur, wenn sie der Bundeskanzlei bis zum 1. Mai 2027 jede seit der Eintragung eingetretene Änderung der Statuten, des Namens, des Sitzes und der Namen und Adressen der präsidierenden und der geschäftsführenden Person der Bundespartei gemeldet hat.",
        ],
      },
      {
        id: "one-list",
        heading: "Nur eine Liste",
        paragraphs: [
          "Keine Person darf auf mehr als einem Wahlvorschlag desselben Kantons stehen oder auf Wahlvorschlägen in mehr als einem Kanton mit Verhältniswahl. Der Kanton streicht eine Person, die auf mehr als einem seiner Wahlvorschläge steht. Die Bundeskanzlei streicht eine Person, die in mehr als einem dieser Kantone steht.",
        ],
      },
      {
        id: "majority",
        heading: "Kantone mit einem Sitz",
        paragraphs: [
          "Sechs Kantone wählen ein Mitglied im Mehrheitsverfahren. Es sind Uri, Obwalden, Nidwalden, Glarus, Appenzell Ausserrhoden und Appenzell Innerrhoden. Sieht das kantonale Recht eine stille Wahl vor, müssen die Kandidaturen am 6. September 2027 um 12 Uhr eingetroffen sein. Liegt bis dahin nur eine gültige Kandidatur vor, ist die Person ohne Urnengang gewählt. Der Leitfaden vom 28. Oktober 2026 schreibt, dass Obwalden und Nidwalden eine stille Wahl vorgesehen haben. Derselbe Leitfaden nennt Uri, Glarus, Appenzell Ausserrhoden und Appenzell Innerrhoden als Kantone ohne stille Wahl. Dort gilt diese Frist von 12 Uhr nicht. In diesen vier Kantonen kann für jede wählbare Person gestimmt werden. Der Kanton kann Kandidaturen veröffentlichen, die bis zum 6. September 2027 gemeldet wurden.",
        ],
      },
      {
        id: "papers",
        heading: "Unterlagen an die Stimmberechtigten",
        paragraphs: [
          "Die Kantone stellen die Wahlzettel mindestens drei Wochen und frühestens vier Wochen vor dem Wahltag zu. Dieses Fenster läuft vom 26. September 2027 bis zum 3. Oktober 2027.",
        ],
      },
      {
        id: "names",
        heading: "Keine Namen",
        paragraphs: [
          "Diese Seite druckt keinen Namen. Wahlvorschläge in Kantonen mit mehr als einem Sitz sind erst an einem Montag im August 2027 fällig. Wo ein Kanton mit einem Sitz Kandidaturen sammelt, liegt dieser Termin am 6. September 2027. Sobald eine amtliche Namensliste gelesen ist, ersetzt sie diesen Text, zusammen mit dem Datum der Lesung.",
        ],
      },
    ];
  }
  if (lang === "fr") {
    return [
      {
        id: "read",
        heading: "Ce qui a été lu le 6 décembre 2026",
        paragraphs: [
          "La circulaire du Conseil fédéral du 28 octobre 2026 (BBl 2026 2919) est l’instruction pour le renouvellement intégral du Conseil national le 24 octobre 2027. Fedlex indique le 27 octobre 2026 comme date de décision et le 29 octobre 2026 comme date de publication. Le guide de la Chancellerie fédérale pour les groupes candidats porte la date du 28 octobre 2026. Les deux textes, dans leur version allemande, ont été lus le 6 décembre 2026. La 52e législature s’achève lorsque le nouveau Conseil se constitue le lundi 6 décembre 2027.",
          "La page de la Chancellerie fédérale « Nationalratswahlen 2027 », publiée le 28 octobre 2026 et lue le 6 décembre 2026, indique le 24 octobre 2027 et renvoie à la circulaire, au guide et au portail ch.ch/wahlen2027. Elle n’imprime aucun nom. La page d’ensemble « Nationalratswahlen » indique le même jour de vote et aucun nom non plus.",
        ],
      },
      {
        id: "deadline",
        heading: "Quand les propositions doivent arriver",
        paragraphs: [
          "Dans les 20 cantons qui élisent plus d’un membre, le canton choisit un lundi. La circulaire place ce jour au plus tôt le 2 août 2027 et au plus tard le 30 août 2027. La proposition doit arriver au gouvernement cantonal avant la fin des heures de bureau ce jour. La remettre à la poste ce jour ne suffit pas. Le guide imprime un calendrier pour un délai au 2 août, au 9 août, au 16 août, au 23 août ou au 30 août 2027.",
          mondayParagraph(lang),
          "Le droit fédéral exige que chaque proposition soit corrigée le deuxième lundi après le jour du dépôt. Le droit cantonal peut ramener ce délai à une semaine. Ensuite, une proposition ne peut plus être modifiée. Les apparentements de listes peuvent être déposés jusqu’à la fin de ce même délai.",
        ],
      },
      {
        id: "signatures",
        heading: "Signatures",
        paragraphs: [
          "Dans un canton qui élit plus d’un membre, chaque proposition doit être signée à la main par un nombre minimal d’électeurs qui habitent le canton. Aucun électeur ne peut signer plus d’une proposition. La signature ne peut plus être retirée après le dépôt. La circulaire imprime ces nombres.",
          "Un parti n’a pas à réunir ce nombre lorsque les deux conditions suivantes sont réunies. Il est inscrit au registre des partis de la Chancellerie fédérale au plus tard le 31 décembre 2026. Dans ce même canton, il occupe un siège au Conseil national pendant la législature en cours, ou il a obtenu au moins 3 pour cent des voix au renouvellement du 22 octobre 2023. Il dépose tout de même les signatures valables de chaque candidat et de la personne qui préside le parti cantonal ainsi que de la personne qui le dirige. Un parti déjà inscrit conserve cet allègement seulement s’il a signalé à la Chancellerie fédérale, au plus tard le 1er mai 2027, chaque changement survenu depuis l’inscription dans ses statuts, son nom, son siège, et les noms et adresses de la personne qui préside le parti fédéral et de la personne qui le dirige.",
        ],
      },
      {
        id: "one-list",
        heading: "Une seule liste",
        paragraphs: [
          "Aucune personne ne peut figurer sur plus d’une proposition du même canton, ni sur des propositions dans plus d’un canton à la proportionnelle. Le canton raye une personne qui figure sur plus d’une de ses propositions. La Chancellerie fédérale raye une personne qui figure dans plus d’un de ces cantons.",
        ],
      },
      {
        id: "majority",
        heading: "Cantons à un seul siège",
        paragraphs: [
          "Six cantons élisent un membre au scrutin majoritaire. Ce sont Uri, Obwalden, Nidwalden, Glarus, Appenzell Ausserrhoden et Appenzell Innerrhoden. Lorsque la loi cantonale permet une élection sans scrutin, les candidatures doivent arriver le 6 septembre 2027 à 12 heures. Si une seule candidature valable est arrivée à cette heure, la personne est élue sans vote. Le guide du 28 octobre 2026 écrit qu’Obwalden et Nidwalden ont prévu une élection sans scrutin. Le même guide nomme Uri, Glarus, Appenzell Ausserrhoden et Appenzell Innerrhoden comme cantons sans élection sans scrutin. Le délai de midi ne s’y applique pas. Dans ces quatre cantons, on peut voter pour toute personne éligible. Le canton peut publier les candidatures annoncées au plus tard le 6 septembre 2027.",
        ],
      },
      {
        id: "papers",
        heading: "Documents envoyés aux électeurs",
        paragraphs: [
          "Les cantons envoient les bulletins au moins trois semaines avant le jour du vote, et au plus tôt quatre semaines avant ce jour. Cette fenêtre va du 26 septembre 2027 au 3 octobre 2027.",
        ],
      },
      {
        id: "names",
        heading: "Aucun nom",
        paragraphs: [
          "Cette page n’imprime aucun nom. Les propositions dans les cantons qui élisent plus d’un membre ne sont dues qu’un lundi d’août 2027. Lorsqu’un canton à un seul siège recueille des candidatures, cette date est le 6 septembre 2027. Dès qu’une liste officielle de noms aura été lue, elle remplacera ce texte, avec la date de cette lecture.",
        ],
      },
    ];
  }
  if (lang === "it") {
    return [
      {
        id: "read",
        heading: "Che cosa è stato letto il 6 dicembre 2026",
        paragraphs: [
          "La circolare del Consiglio federale del 28 ottobre 2026 (BBl 2026 2919) è l’istruzione per il rinnovo integrale del Consiglio nazionale del 24 ottobre 2027. Fedlex indica il 27 ottobre 2026 come data della decisione e il 29 ottobre 2026 come data di pubblicazione. La guida della Cancelleria federale per i gruppi candidati porta la data del 28 ottobre 2026. I due testi, nella versione tedesca, sono stati letti il 6 dicembre 2026. La 52ª legislatura termina quando il nuovo Consiglio si costituisce lunedì 6 dicembre 2027.",
          "La pagina della Cancelleria federale «Nationalratswahlen 2027», pubblicata il 28 ottobre 2026 e letta il 6 dicembre 2026, indica il 24 ottobre 2027 e rinvia alla circolare, alla guida e al portale ch.ch/wahlen2027. Non stampa nomi. La pagina di sintesi «Nationalratswahlen» indica lo stesso giorno di votazione e neppure un nome.",
        ],
      },
      {
        id: "deadline",
        heading: "Quando le proposte devono arrivare",
        paragraphs: [
          "Nei 20 cantoni che eleggono più di un membro, il cantone sceglie un lunedì. La circolare colloca questo giorno non prima del 2 agosto 2027 e non dopo il 30 agosto 2027. La proposta deve arrivare al governo cantonale entro la fine dell’orario d’ufficio quel giorno. Consegnarla alla posta quel giorno non basta. La guida stampa un calendario per un termine al 2 agosto, al 9 agosto, al 16 agosto, al 23 agosto o al 30 agosto 2027.",
          mondayParagraph(lang),
          "Il diritto federale esige che ogni proposta sia corretta il secondo lunedì dopo il giorno di deposito. Il diritto cantonale può ridurre questo termine a una settimana. Dopo la scadenza una proposta non può più essere modificata. I collegamenti di lista possono essere depositati fino alla fine dello stesso termine.",
        ],
      },
      {
        id: "signatures",
        heading: "Firme",
        paragraphs: [
          "In un cantone che elegge più di un membro, ogni proposta deve essere firmata a mano da un numero minimo di elettori che abitano nel cantone. Nessun elettore può firmare più di una proposta. La firma non può essere ritirata dopo il deposito. La circolare stampa questi numeri.",
          "Un partito non deve raccogliere questo numero quando sono vere entrambe le condizioni seguenti. È iscritto nel registro dei partiti della Cancelleria federale entro il 31 dicembre 2026. Nello stesso cantone occupa un seggio nel Consiglio nazionale durante la legislatura in corso, oppure ha ottenuto almeno il 3 per cento dei voti al rinnovo del 22 ottobre 2023. Deve comunque depositare le firme valide di ogni candidato e della persona che presiede il partito cantonale nonché della persona che lo dirige. Un partito già iscritto conserva questa agevolazione solo se, entro il 1° maggio 2027, ha comunicato alla Cancelleria federale ogni modifica successiva all’iscrizione nello statuto, nel nome, nella sede e nei nomi e negli indirizzi della persona che presiede il partito federale e della persona che lo dirige.",
        ],
      },
      {
        id: "one-list",
        heading: "Una sola lista",
        paragraphs: [
          "Nessuna persona può stare su più di una proposta dello stesso cantone, né su proposte in più di un cantone a rappresentanza proporzionale. Il cantone cancella una persona che compare su più di una delle sue proposte. La Cancelleria federale cancella una persona che compare in più di uno di questi cantoni.",
        ],
      },
      {
        id: "majority",
        heading: "Cantoni con un solo seggio",
        paragraphs: [
          "Sei cantoni eleggono un membro a maggioranza. Sono Uri, Obwalden, Nidwalden, Glarus, Appenzell Ausserrhoden e Appenzell Innerrhoden. Se la legge cantonale consente un’elezione senza votazione, le candidature devono arrivare il 6 settembre 2027 alle ore 12. Se entro quell’ora è arrivata una sola candidatura valida, la persona è eletta senza voto. La guida del 28 ottobre 2026 scrive che Obwalden e Nidwalden hanno previsto un’elezione senza votazione. La stessa guida indica Uri, Glarus, Appenzell Ausserrhoden e Appenzell Innerrhoden come cantoni senza elezione senza votazione. Il termine delle ore 12 non si applica lì. In questi quattro cantoni si può votare per ogni persona eleggibile. Il cantone può pubblicare le candidature annunciate entro il 6 settembre 2027.",
        ],
      },
      {
        id: "papers",
        heading: "Materiale inviato agli elettori",
        paragraphs: [
          "I cantoni inviano le schede almeno tre settimane prima del giorno del voto, e non prima di quattro settimane prima di quel giorno. Questa finestra va dal 26 settembre 2027 al 3 ottobre 2027.",
        ],
      },
      {
        id: "names",
        heading: "Nessun nome",
        paragraphs: [
          "Questa pagina non stampa alcun nome. Le proposte nei cantoni che eleggono più di un membro scadono solo un lunedì di agosto 2027. Dove un cantone con un solo seggio raccoglie candidature, questa data è il 6 settembre 2027. Quando un elenco ufficiale di nomi sarà stato letto, sostituirà questo testo, con la data di quella lettura.",
        ],
      },
    ];
  }
  return [
    {
      id: "read",
      heading: "What was read on 6 December 2026",
      paragraphs: [
        "The Federal Council circular of 28 October 2026 (BBl 2026 2919) is the instruction for the full renewal of the National Council on 24 October 2027. Fedlex prints 27 October 2026 as the decision date and 29 October 2026 as the publication date. The Federal Chancellery guide for candidate groups is dated 28 October 2026. The German text of both was read on 6 December 2026. The 52nd term ends when the newly elected Council is constituted on Monday 6 December 2027.",
        "The Federal Chancellery page “Nationalratswahlen 2027”, published on 28 October 2026 and read on 6 December 2026, states 24 October 2027 and points to the circular, the guide, and the portal ch.ch/wahlen2027. It prints no names. The overview page “Nationalratswahlen” states the same polling day and no names either.",
      ],
    },
    {
      id: "deadline",
      heading: "When proposals must arrive",
      paragraphs: [
        "In the 20 cantons that elect more than one member, the canton chooses one Monday. The circular places that day no earlier than 2 August 2027 and no later than 30 August 2027. The proposal must reach the cantonal government by the end of office hours that day. Handing it to the post on that day is not enough. The guide prints a timetable for a filing Monday of 2 August, 9 August, 16 August, 23 August, or 30 August 2027.",
        mondayParagraph(lang),
        "Federal law requires every proposal to be corrected by the second Monday after the filing day. Cantonal law may shorten that period to one week. After the period ends, a proposal may not be changed. List combinations can be filed until the end of that same period.",
      ],
    },
    {
      id: "signatures",
      heading: "Signatures",
      paragraphs: [
        "In a canton that elects more than one member, each proposal must be signed by hand by a minimum number of voters who live in that canton. No voter may sign more than one proposal. A signature cannot be withdrawn after filing. The circular prints these numbers.",
        "A party does not have to collect that number when both of the following are true. It was entered in the Federal Chancellery party register by 31 December 2026. In that same canton it holds a National Council seat in the term now ending, or it reached at least 3 percent of the vote at the renewal of 22 October 2023. It still files the valid signatures of every candidate and of the presiding officer and the managing officer of the cantonal party. A party already in the register keeps this relief only if, by 1 May 2027, it has reported every change since registration in its statutes, its name, its seat, and the names and addresses of the presiding officer and the managing officer of the federal party.",
      ],
    },
    {
      id: "one-list",
      heading: "One list only",
      paragraphs: [
        "No person may stand on more than one proposal in the same canton, or on proposals in more than one canton that uses proportional representation. The canton removes a person who appears on more than one of its own proposals. The Federal Chancellery removes a person who appears in more than one of those cantons.",
      ],
    },
    {
      id: "majority",
      heading: "Cantons with one seat",
      paragraphs: [
        "Six cantons elect one member by majority. They are Uri, Obwalden, Nidwalden, Glarus, Appenzell Ausserrhoden and Appenzell Innerrhoden. Where cantonal law allows an election with no ballot, candidacies must arrive by 12:00 on 6 September 2027. If only one valid candidacy has arrived by then, that person is elected with no ballot. The guide of 28 October 2026 says Obwalden and Nidwalden have provided for an election with no ballot. The same guide names Uri, Glarus, Appenzell Ausserrhoden and Appenzell Innerrhoden as the cantons with no such election, so that noon deadline does not apply there. In those four cantons a voter may vote for any eligible person. The canton may publish candidacies notified by 6 September 2027.",
      ],
    },
    {
      id: "papers",
      heading: "Papers sent to voters",
      paragraphs: [
        "Cantons send ballot papers at least three weeks before polling day, and not earlier than four weeks before it. That window runs from 26 September 2027 through 3 October 2027.",
      ],
    },
    {
      id: "names",
      heading: "No names",
      paragraphs: [
        "This page prints no name. Proposals in cantons that elect more than one member are not due until a Monday in August 2027. Where a canton with one seat collects candidacies, that date is 6 September 2027. When an official list of names is read, it will replace this text, together with the date the list was read.",
      ],
    },
  ];
}

export function candidateFiling(lang: ChLang): CandidateFiling {
  const base = COPY[lang];
  return { ...base, sections: sectionsFor(lang) };
}

export function quorumRows(): { abbr: string; name: string; signatures: number }[] {
  return PROPORTIONAL_QUORUMS.map((row) => {
    const canton = CANTONS.find((item) => item.abbr === row.abbr);
    if (!canton) throw new Error(row.abbr);
    return { abbr: row.abbr, name: canton.article1Name, signatures: row.signatures };
  });
}

const DASH = /[\u002D\u2010\u2011\u2012\u2013\u2014\u2015]/;

function assertProse(value: string, where: string): void {
  if (DASH.test(value)) throw new Error(`Dash or hyphen in ${where}`);
  if (/\b(Joshua|Israel Ventures)\b/.test(value)) throw new Error(`Name in ${where}`);
}

function assertFilingCopy(): void {
  if (PROPORTIONAL_QUORUMS.length !== 20) throw new Error("Expected 20 proportional quorums");
  const seen = new Set<string>();
  for (const row of PROPORTIONAL_QUORUMS) {
    if (seen.has(row.abbr) || row.signatures < 100) throw new Error(row.abbr);
    seen.add(row.abbr);
  }
  if (PROPORTIONAL_QUORUMS.find((row) => row.abbr === "ZH")?.signatures !== 400) throw new Error("Zürich quorum");
  if (PROPORTIONAL_QUORUMS.find((row) => row.abbr === "GE")?.signatures !== 200) throw new Error("Genf quorum");
  if (PROPORTIONAL_QUORUMS.find((row) => row.abbr === "JU")?.signatures !== 100) throw new Error("Jura quorum");
  for (const [abbr, iso] of Object.entries(CANTON_FILING_MONDAYS)) {
    if (!iso || !(FILING_MONDAYS as readonly string[]).includes(iso)) throw new Error(`${abbr} filing Monday`);
    if (!CANTONS.some((canton) => canton.abbr === abbr)) throw new Error(abbr);
  }
  for (const id of CANDIDATE_SOURCE_IDS) sourceById(id);
  for (const lang of ["de", "fr", "it", "en"] as const) {
    const filing = candidateFiling(lang);
    if ([...filing.description].length > 160) throw new Error(`${lang} description is ${[...filing.description].length}`);
    if ([...filing.title].length > 42) throw new Error(`${lang} title is ${[...filing.title].length}`);
    assertProse(filing.title, `${lang} title`);
    assertProse(filing.description, `${lang} description`);
    assertProse(filing.lede, `${lang} lede`);
    assertProse(filing.tableCaption, `${lang} caption`);
    assertProse(filing.cantonHeader, `${lang} canton header`);
    assertProse(filing.signatureHeader, `${lang} signature header`);
    assertProse(ui(lang).candidateGap, `${lang} gap`);
    for (const section of filing.sections) {
      assertProse(section.heading, `${lang} ${section.id} heading`);
      for (const paragraph of section.paragraphs) assertProse(paragraph, `${lang} ${section.id}`);
    }
    for (const iso of FILING_MONDAYS) assertProse(proseDate(iso, lang), `${lang} date ${iso}`);
  }
}

assertFilingCopy();
