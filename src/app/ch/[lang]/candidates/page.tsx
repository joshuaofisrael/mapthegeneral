import { GapNote } from "@/components/GapNote";
import { ChFrame } from "../../frame";
import { asChLang } from "../../lang";
import { chMetadata } from "../../meta";
import { alphaCantons } from "../../../../../data/ch/cantons";
import { CANDIDATE_SOURCE_IDS, candidateFiling, quorumRows } from "../../../../../data/ch/candidate-filing";
import { cantonPath, chHome } from "../../../../../data/ch/search";
import Link from "@/components/AnchorLink";
import { sourceById, sourcesById } from "../../../../../data/ch/sources";
import { ui } from "../../../../../data/ch/ui";

export function generateStaticParams() {
  return [{ lang: "de" }, { lang: "fr" }, { lang: "it" }, { lang: "en" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asChLang((await params).lang);
  const filing = candidateFiling(lang);
  return chMetadata({
    title: filing.title,
    description: filing.description,
    path: `${chHome(lang)}candidates/`,
    lang,
  });
}

export default async function CandidatesPage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asChLang((await params).lang);
  const copy = ui(lang);
  const filing = candidateFiling(lang);
  const path = `${chHome(lang)}candidates/`;
  const office = sourceById("bk-nationalrat");
  const rows = quorumRows();
  return (
    <ChFrame
      lang={lang}
      path={path}
      crumbs={[
        { name: copy.home, path: "/" },
        { name: copy.switzerland, path: "/ch/" },
        { name: copy.switzerland, path: chHome(lang) },
        { name: copy.candidates, path },
      ]}
      title={filing.title}
      lede={filing.lede}
      officeHref={office.url}
      sources={sourcesById([...CANDIDATE_SOURCE_IDS])}
      checkedOn="December 6, 2026"
    >
      <GapNote label={copy.gap} text={copy.candidateGap} />
      {filing.sections.map((section) => (
        <section key={section.id}>
          <h2 className="font-serif text-2xl font-semibold">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="mt-3 leading-7">
              {paragraph}
            </p>
          ))}
          {section.id === "signatures" ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="mb-2 text-left">{filing.tableCaption}</caption>
                <thead>
                  <tr>
                    <th className="py-1 text-left font-semibold">{filing.cantonHeader}</th>
                    <th className="py-1 text-right font-semibold">{filing.signatureHeader}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.abbr} className="border-t border-line">
                      <td className="py-1">{row.name}</td>
                      <td className="py-1 text-right tabular-nums">{row.signatures}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>
      ))}
      <section>
        <h2 className="font-serif text-2xl font-semibold">{copy.cantons}</h2>
        <ul className="mt-4 columns-1 gap-x-8 text-sm sm:columns-2 lg:columns-3">
          {alphaCantons().map((canton) => (
            <li key={canton.slug} className="mb-1">
              <Link className="text-navy underline" href={cantonPath(lang, canton.slug)}>
                {canton.officialName}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ChFrame>
  );
}
