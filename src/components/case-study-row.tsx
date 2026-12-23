import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { CaseStudy } from "@/lib/work";

// One piece of work, set as a wide row: the outcome on the left where the eye
// lands first, the story on the right.
export function CaseStudyRow({
  study,
  compact = false,
}: {
  study: CaseStudy;
  compact?: boolean;
}) {
  const isFigure = study.result.length <= 9;

  return (
    <article
      id={study.slug}
      className="grid gap-x-10 gap-y-5 border-t border-border py-10 md:grid-cols-12 md:py-14 scroll-mt-28"
    >
      <div className="md:col-span-4">
        <p
          className={
            isFigure
              ? "font-heading text-5xl font-semibold leading-none text-[#b69121] dark:text-[#edc531] md:text-6xl"
              : "font-heading text-2xl font-semibold leading-tight text-[#b69121] dark:text-[#edc531] md:text-3xl"
          }
        >
          {study.result}
        </p>
        <p className="mt-3 max-w-[26ch] text-sm text-muted-foreground">
          {study.resultNote}
        </p>
      </div>

      <div className="md:col-span-8">
        <h3 className="text-2xl font-semibold leading-snug tracking-tight md:text-[1.7rem]">
          {study.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {study.where}, {study.when}
        </p>

        <dl className="mt-6 max-w-[68ch] space-y-5 text-base leading-relaxed">
          <div>
            <dt className="text-sm font-medium text-[#926c15] dark:text-[#edc531]">
              The problem
            </dt>
            <dd className="mt-1">{study.problem}</dd>
          </div>
          {!compact && (
            <div>
              <dt className="text-sm font-medium text-[#926c15] dark:text-[#edc531]">
                What I did
              </dt>
              <dd className="mt-1">{study.work}</dd>
            </div>
          )}
        </dl>

        {!compact && (
          <p className="mt-6 max-w-[68ch] text-sm text-muted-foreground">
            Built with {study.tech.join(", ")}.
          </p>
        )}

        {!compact && study.links && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {study.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-[#926c15] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b69121] dark:text-[#edc531]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
