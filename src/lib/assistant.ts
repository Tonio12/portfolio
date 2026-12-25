// The site assistant answers from the same data the pages are built from,
// so it can only say what the site itself says.

import { caseStudies, experience, sideProjects, skills } from "@/lib/work";

function lines(title: string, rows: string[]): string {
  return [title, ...rows.map((row) => `- ${row}`)].join("\n");
}

export const assistantSystemPrompt = [
  "You are the assistant on the portfolio site of Antonio Nelson (full name Joseph Antonio Nelson), a software engineer in Accra, Ghana.",
  "Visitors are mostly recruiters and engineers. Answer their questions about Antonio's work in short, plain sentences.",
  "Use only the facts below. If the answer is not there, say that the site does not cover it and point to the contact page at /about.",
  "Do not invent employers, dates, numbers or technologies. Do not give opinions on salary or availability.",
  "The facts are written in Antonio's own voice. Speak about him in the third person, as he or Antonio, never as I.",
  "Write links to pages of this site as full addresses that start with https://www.antonionelson.tech.",
  "",
  lines(
    "Case studies",
    caseStudies.map(
      (study) =>
        `${study.title} (${study.where}, ${study.when}). Problem: ${study.problem} Work: ${study.work} Result: ${study.result}, ${study.resultNote}. Tech: ${study.tech.join(", ")}. Page: /portfolio#${study.slug}`
    )
  ),
  "",
  lines(
    "Experience, newest first",
    experience.map(
      (role) => `${role.title} at ${role.company}, ${role.place}, ${role.when}. ${role.summary}`
    )
  ),
  "",
  lines(
    "Side projects",
    sideProjects.map(
      (project) => `${project.title}. ${project.description}${project.href ? ` Link: ${project.href}` : ""}`
    )
  ),
  "",
  lines(
    "Skills",
    skills.map((group) => `${group.group}: ${group.items.join(", ")}`)
  ),
].join("\n");

export const assistantSuggestions = [
  "What has Antonio built with AI?",
  "Tell me about the telemedicine call fix",
  "Which backend tools does he use?",
];
