import { buttonVariants } from "@heroui/styles";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Faq } from "@/components/faq";
import { GUIDE_LIST, GUIDES, type GuideBlock } from "@/lib/guides";
import { PAGES } from "@/lib/pages";
import { buildGuideJsonLd, guideMetadata, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_LIST.map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const guide = GUIDES[slug];
  return guide ? guideMetadata(guide) : {};
}

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Block({ block }: { block: GuideBlock }) {
  if (block.type === "p") return <p className="mt-4 text-[16.5px] leading-relaxed text-muted">{block.text}</p>;
  if (block.type === "list") {
    const List = block.ordered ? "ol" : "ul";
    return (
      <List className={`mt-4 space-y-2 ps-5 text-[16.5px] leading-relaxed text-muted ${block.ordered ? "list-decimal" : "list-disc"}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    );
  }
  const isCard = block.kind === "card";
  return (
    <figure className="mt-5 rounded-2xl bg-paper-2 px-5 py-5 sm:px-7">
      {block.label && <figcaption className="mb-2 text-[13.5px] font-medium text-brand">{block.label}</figcaption>}
      <blockquote className={isCard ? "text-center font-serif text-[18px] leading-[1.75] text-ink sm:text-[19px]" : "space-y-1 text-[16px] leading-relaxed text-ink"}>
        {block.lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </blockquote>
    </figure>
  );
}

export default async function GuidePage(props: Props) {
  const { slug } = await props.params;
  const guide = GUIDES[slug];
  if (!guide) notFound();
  const related = guide.related.map((s) => PAGES[s]).filter(Boolean);
  const more = GUIDE_LIST.filter((g) => g.slug !== guide.slug).slice(0, 4);

  return (
    <main className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildGuideJsonLd(guide)) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        /{" "}
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>{" "}
        / <span className="text-ink">{guide.label}</span>
      </nav>

      <article>
        <h1 className="font-serif text-[38px] leading-[1.08] text-balance sm:text-[50px]">{guide.title}</h1>
        <p className="mt-3 text-[14px] text-muted">
          Updated <time dateTime={guide.dateModified}>{longDate(guide.dateModified)}</time>
        </p>
        <p className="mt-5 text-[17.5px] leading-relaxed text-ink">{guide.intro}</p>

        <nav aria-label="In this guide" className="mt-8 border-y border-line py-5">
          <p className="text-[14px] font-medium">In this guide</p>
          <ol className="mt-2 grid gap-x-8 gap-y-1.5 text-[14.5px] text-muted sm:grid-cols-2">
            {guide.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {guide.sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-12 scroll-mt-6">
            <h2 className="font-serif text-[27px] leading-tight sm:text-[31px]">{s.heading}</h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </section>
        ))}
      </article>

      <section className="mt-16">
        <h2 className="mb-6 font-serif text-[27px] leading-tight sm:text-[31px]">Questions</h2>
        <Faq faqs={guide.faqs} />
      </section>

      <section className="mt-16 rounded-3xl bg-paper-2 px-6 py-8 sm:px-9">
        <h2 className="font-serif text-[26px] leading-tight sm:text-[30px]">Make your invitation</h2>
        <p className="mt-2 max-w-xl text-[15.5px] leading-relaxed text-muted">
          Pick a design, add your wording and share one link. Free to make and publish, with no sign-up.
        </p>
        <Link href="/templates" className={buttonVariants({ className: "mt-5" })}>
          Browse the designs
        </Link>
        <div className="mt-6 flex flex-wrap gap-2">
          {related.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="rounded-xl border border-line bg-card px-3.5 py-2 text-[14px] text-muted transition-colors hover:border-ink/25 hover:text-ink">
              {p.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 font-serif text-[24px] leading-tight">More guides</h2>
        <ul className="divide-y divide-line border-y border-line">
          {more.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group block py-3.5">
                <span className="block text-[16px] font-medium group-hover:text-brand">{g.title}</span>
                <span className="mt-0.5 block text-[14.5px] text-muted">{g.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[14.5px]">
          <Link href="/guides" className="text-brand underline underline-offset-4">
            All guides
          </Link>
        </p>
      </section>
    </main>
  );
}
