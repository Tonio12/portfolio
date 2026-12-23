"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { JsonLd, createPersonStructuredData } from "@/components/json-ld";
import { HeartTrace } from "@/components/heart-trace";
import { CaseStudyRow } from "@/components/case-study-row";
import { caseStudies } from "@/lib/work";
import routes from "@/lib/routes";

const featured = ["ai-products", "calls-that-never-rang", "heart-sounds"];

export default function Home() {
  const selected = caseStudies.filter((study) => featured.includes(study.slug));

  return (
    <div className="mx-auto max-w-6xl pb-24">
      <JsonLd
        data={createPersonStructuredData(
          "Antonio Nelson",
          "Software Engineer",
          "Software engineer in Accra, Ghana, building production web, mobile and AI systems, with a background in machine learning and embedded hardware.",
          undefined,
          undefined,
          [routes.social.github, routes.social.linkedin, routes.social.twitter]
        )}
      />

      <section className="pt-6 md:pt-10">
        <p className="text-base text-muted-foreground">
          Antonio Nelson, software engineer in Accra, Ghana
        </p>
        <h1 className="mt-5 max-w-[18ch] text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          I build software people rely on, and I find out why it breaks.
        </h1>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
          Four years shipping web, mobile and AI features to real customers.
          Before that I trained a classifier on heart sounds and built the
          circuit that recorded them, so I am at home from the sensor to the
          server.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href={routes.portfolio}
            className="inline-flex h-12 items-center justify-center rounded-md bg-[#926c15] px-7 text-base font-medium text-white transition-colors hover:bg-[#76520e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b69121]"
          >
            See my work
          </Link>
          <a
            href={`mailto:${routes.email}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#b69121]/40 px-7 text-base font-medium transition-colors hover:bg-[#b69121]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b69121]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email me
          </a>
        </div>
      </section>

      <section className="mt-12 md:mt-14" aria-label="Heart sound waveform">
        <HeartTrace />
      </section>

      <section className="mt-20 md:mt-28">
        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Selected work
        </h2>
        <div className="mt-8">
          {selected.map((study) => (
            <CaseStudyRow key={study.slug} study={study} compact />
          ))}
        </div>
        <div className="border-t border-border pt-8">
          <Link
            href={routes.portfolio}
            className="text-lg font-medium text-[#926c15] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b69121] dark:text-[#edc531]"
          >
            Read all the case studies
          </Link>
        </div>
      </section>
    </div>
  );
}
