"use client";

import Image from "next/image"
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Download, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { experience, skills } from "@/lib/work";

// Image imports
const image1 = "/images/formal.webp";
const image2 = "/images/family.webp";
const image3 = "/images/golf.webp";
const image4 = "/images/zebra.webp";
const image5 = "/images/food.webp";

function Photos() {
  const rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2'];

  return (
    <div className="mt-16 sm:mt-20 -mx-4 sm:-mx-6 md:-mx-8 lg:w-screen lg:max-w-none lg:-ml-[calc(50vw-50%+1rem)] lg:-mr-[calc(50vw-50%+1rem)]">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {[image1, image2, image3, image4, image5].map((image, imageIndex) => (
          <div
            key={image}
            className={cn(
              'relative aspect-9/10 w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <Image
              src={image}
              alt=""
              width={500}
              height={600}
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className="container py-24 mx-auto">
      <motion.div 
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="space-y-6 text-lg text-muted-foreground max-w-2xl mx-auto">
           <h1 className="text-4xl font-bold tracking-tight mb-6 text-[#b69121] dark:text-[#edc531]">
          About Me
        </h1>
          <p>
            My name is Antonio Nelson. I am from Ghana. Ever since I was a kid, I loved mathematics. 
            I loved challenges and solving complex problems.
          </p>
          <p>
            When it got to university, I almost offered dentistry but I chose engineering (computer engineering) — 
            the best choice of my life.
          </p>
          <p>
            As a software engineer, I combine my passion for problem-solving with technical expertise to build 
            innovative solutions. I enjoy the process of transforming complex requirements into elegant, 
            functional applications.
          </p>
        </div>
        
        {/* Photo Gallery */}
        <Photos />
        
        {/* Experience, newest first */}
        <section className="mt-20 md:mt-28">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Experience</h2>
          <ol className="mt-10">
            {experience.map((role) => (
              <li
                key={`${role.company}-${role.when}`}
                className="grid gap-x-10 gap-y-2 border-t border-border py-7 md:grid-cols-12"
              >
                <p className="text-sm text-muted-foreground md:col-span-3 md:pt-1">{role.when}</p>
                <div className="md:col-span-9">
                  <h3 className="text-xl font-medium">
                    {role.title}, {role.company}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{role.place}</p>
                  <p className="mt-3 max-w-[64ch] leading-relaxed">{role.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="border-t border-border pt-8">
            <Button className="bg-[#926c15] hover:bg-[#76520e] text-white" asChild>
              <a
                href="https://drive.google.com/file/d/16AdC2qb2cpa6N8RlzaPgEt-XXBAqkgIO/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>
        </section>

        {/* Skills and education */}
        <section className="mt-20 grid gap-x-10 gap-y-12 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-3xl font-semibold tracking-tight">Skills</h2>
            <dl className="mt-8 space-y-5">
              {skills.map((set) => (
                <div key={set.group} className="grid gap-1 sm:grid-cols-3 sm:gap-6">
                  <dt className="text-sm font-medium text-[#926c15] dark:text-[#edc531]">{set.group}</dt>
                  <dd className="sm:col-span-2">{set.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight">Education</h2>
            <p className="mt-8 font-medium">BSc Engineering, Computer Engineering</p>
            <p className="mt-1 text-sm text-muted-foreground">University of Ghana, 2018 to 2022</p>

            <h2 className="mt-12 text-3xl font-semibold tracking-tight">Find me</h2>
            <ul className="mt-8 space-y-4">
              <li>
                <Link href="https://github.com/Tonio12" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-[#926c15] dark:hover:text-[#edc531] transition-colors">
                  <Github className="mr-2 h-5 w-5" />
                  GitHub
                </Link>
              </li>
              <li>
                <Link href="https://www.linkedin.com/in/jaf-nelson/" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-[#926c15] dark:hover:text-[#edc531] transition-colors">
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="https://x.com/An_toni1" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-[#926c15] dark:hover:text-[#edc531] transition-colors">
                  <Twitter className="mr-2 h-5 w-5" />
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="mailto:nelson.antonio.an@gmail.com" className="flex items-center hover:text-[#926c15] dark:hover:text-[#edc531] transition-colors">
                  <Mail className="mr-2 h-5 w-5" />
                  Email
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
