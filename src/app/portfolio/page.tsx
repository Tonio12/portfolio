import Link from "next/link";
import { CaseStudyRow } from "@/components/case-study-row";
import { caseStudies, sideProjects } from "@/lib/work";

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-6xl pb-24 pt-10 md:pt-16">
      <h1 className="max-w-[16ch] text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
        Work that shipped
      </h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
        Each piece of work below has the problem I was handed, what I did
        about it, and what came out. Most of it runs in production for
        customers today.
      </p>

      <div className="mt-12">
        {caseStudies.map((study) => (
          <CaseStudyRow key={study.slug} study={study} />
        ))}
      </div>

      <section className="border-t border-border pt-12 md:pt-16">
        <h2 className="text-3xl font-semibold tracking-tight">
          Smaller things I built
        </h2>
        <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {sideProjects.map((project) => (
            <li key={project.title} className="max-w-[52ch]">
              {project.href ? (
                <Link
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-heading text-xl font-medium underline-offset-4 hover:text-[#926c15] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b69121] dark:hover:text-[#edc531]"
                >
                  {project.title}
                </Link>
              ) : (
                <p className="font-heading text-xl font-medium">
                  {project.title}
                </p>
              )}
              <p className="mt-2 text-muted-foreground">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
