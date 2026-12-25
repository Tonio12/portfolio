// All the work shown on the site lives here, so the pages stay about layout.

export interface CaseStudy {
  slug: string;
  title: string;
  where: string;
  when: string;
  // A figure or a short phrase. It is set large, so keep it short.
  result: string;
  resultNote: string;
  problem: string;
  work: string;
  tech: string[];
  links?: { label: string; href: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-products",
    title: "AI features that paying customers use every day",
    where: "Cognize Corporation",
    when: "Present",
    result: "400+",
    resultNote: "users across the subscription platforms I build and run",
    problem:
      "Three subscription products needed AI features that hold up for real customers, with payments, sign-in and uptime to match.",
    work:
      "For Tenscit, a language and research platform, I built grammar analysis, paraphrasing, translation and research paper analysis. For BestRator, a recruitment platform, I worked with the team on CV generation, screening and AI-led interviews. For PII Forge, I applied AI to analyse incoming email automatically. I also wrote the backend services, the sign-in and permission flows, and the Stripe and Hubtel payment integrations. I host it all on Azure Linux servers and handle deployments and production incidents.",
    tech: ["Node.js", "TypeScript", "React", "Next.js", "PostgreSQL", "Azure", "Nginx", "Stripe", "Hubtel"],
    links: [
      { label: "Tenscit", href: "https://tenscit.com/" },
      { label: "BestRator", href: "https://bestrator.com/" },
      { label: "PII Forge", href: "https://piiforge.com/" },
    ],
  },
  {
    slug: "calls-that-never-rang",
    title: "Patient calls that never reached the doctor",
    where: "Axxend Corporation, telemedicine",
    when: "2024 to 2025",
    result: "Rings on a locked phone",
    resultNote: "and with the app fully closed, on Android and iPhone",
    problem:
      "When a doctor's screen was off or the app was closed, a patient's call simply did not arrive. For a telemedicine service, that is the whole product failing quietly.",
    work:
      "I traced the fault to the operating system ending the app's background processes. I rebuilt call delivery on push notifications with Firebase and CallKit, so the phone itself wakes the app and rings. I then built and released the cross-platform app on the Google Play Store and the Apple App Store, wired to the company's backend.",
    tech: ["Flutter", "Firebase Cloud Messaging", "CallKit", "ZEGOCLOUD"],
  },
  {
    slug: "heart-sounds",
    title: "A low-cost stethoscope that listens with machine learning",
    where: "Final year project, University of Ghana",
    when: "2022",
    result: "92%",
    resultNote: "accuracy, roughly, classifying heart sounds with an SVM",
    problem:
      "Valve disease is often found late where there is no cardiologist nearby. I wanted a cheap device that could flag an abnormal heart sound for referral.",
    work:
      "I fitted an electret microphone to a stethoscope, designed the anti-aliasing filter and amplifier circuits, and captured the sound with an Arduino. On the software side I built the pipeline on PhysioNet recordings, with preprocessing, feature extraction and an SVM classifier, and compared it with spectrogram and CNN approaches for small datasets.",
    tech: ["Python", "scikit-learn", "Signal processing", "Arduino", "Analogue circuits"],
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/Tonio12/Heart-Murmur-Detection-Project",
      },
    ],
  },
  {
    slug: "prediction-engine",
    title: "A football prediction engine that checks its own models",
    where: "Independent project",
    when: "2026",
    result: "Every pull request tested",
    resultNote: "with lint and the full test suite against Postgres",
    problem:
      "The backend had no automated checks, so failing tests and lint errors sat unseen. Its rule for promoting a newly trained model also compared it with a baseline unfairly.",
    work:
      "I added a CI pipeline that runs ruff and pytest against a Postgres service on every pull request, then fixed what it exposed. I changed the promotion check so a candidate model is refitted through the test period before it is scored against the baseline. The models are Poisson and Dixon Coles, fitted with NumPy and SciPy.",
    tech: ["Python", "FastAPI", "NumPy", "SciPy", "pytest", "GitHub Actions", "PostgreSQL"],
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/Tonio12/soccer-predicition",
      },
    ],
  },
  {
    slug: "call-centre",
    title: "OneCall, one screen for a client's calls and email",
    where: "Cognize Corporation",
    when: "Present",
    result: "Voice and email together",
    resultNote: "in a single workspace for the client's agents",
    problem:
      "A client's support agents worked across a phone system and separate inboxes, so a customer's history was split in two.",
    work:
      "I helped deliver OneCall, an omnichannel call-centre platform that brings the client's voice calls and email conversations into one place for their agents.",
    tech: ["Node.js", "TypeScript", "React", "Telephony integration"],
    links: [
      {
        label: "OneCall",
        href: "https://cognizecorporation.co.uk/our-products/onecall/",
      },
    ],
  },
  {
    slug: "messaging",
    title: "Cognize Messaging, WhatsApp chatbots and broadcasts for businesses",
    where: "Cognize Corporation",
    when: "Ongoing",
    result: "Chatbot and broadcast",
    resultNote: "on WhatsApp, in one platform for a business",
    problem:
      "Businesses reach their customers on WhatsApp, but answering and broadcasting by hand does not scale past a few hundred contacts.",
    work:
      "I am building a conversational automation and broadcast platform for businesses on WhatsApp. Part of the work is finding where rule-based flows stop being enough and a learning-based system is needed.",
    tech: ["Node.js", "TypeScript", "WhatsApp Business API"],
    links: [
      {
        label: "Cognize Messaging",
        href: "https://cognizecorporation.co.uk/our-products/whatsapp-business-solutions/",
      },
    ],
  },
  {
    slug: "school-app",
    title: "School fees, reports and exam scores in a parent's pocket",
    where: "Baretech, contract",
    when: "2025 to 2026",
    result: "Parents and wards onboarded",
    resultNote: "with fees, reports and scores in one mobile app",
    problem:
      "Parents had no single place to see what they owed, how their child was doing, or what the last exam score was.",
    work:
      "I built and maintained React Native features that onboard parents and their wards and show fees, reports and exam scores. I integrated the app with the school's backend and third-party systems, and improved its speed and its reliability across devices.",
    tech: ["React Native", "TypeScript", "REST APIs"],
  },
];

export interface SideProject {
  title: string;
  description: string;
  href?: string;
}

export const sideProjects: SideProject[] = [
  {
    title: "Voice-controlled home automation in Ghanaian languages",
    description:
      "A speech and microcontroller system that responds to commands in local languages. Built while teaching at Makerplace.",
  },
  {
    title: "Ghostmode.ai",
    description:
      "A writing assistant that plugs into Gmail and drafts the reply when you do not know what to say.",
    href: "https://ghostmode-ai.vercel.app/",
  },
  {
    title: "BookWise",
    description:
      "A university library system with sign-in, email notices, scheduled workflows and rate limiting.",
    href: "https://charlottes-library.vercel.app/sign-in",
  },
  {
    title: "A2Chat",
    description:
      "A Flutter video calling app that still rings when the app has been closed.",
    href: "https://github.com/Tonio12/flutterVideoChatAppWithCallSignalling",
  },
];

export interface Role {
  title: string;
  company: string;
  place: string;
  when: string;
  summary: string;
}

// Newest first.
export const experience: Role[] = [
  {
    title: "Software Engineer",
    company: "Cognize Corporation",
    place: "Accra, Ghana",
    when: "Present",
    summary:
      "Production web and mobile apps with AI features, payments, and hosting on Azure, for platforms with over 400 users.",
  },
  {
    title: "Software Developer, contract",
    company: "Baretech",
    place: "Ghana",
    when: "Apr 2025 to Jun 2026",
    summary:
      "React Native features for a school app that gives parents their child's fees, reports and exam scores.",
  },
  {
    title: "Software Engineer",
    company: "Akadenia",
    place: "California, United States, remote",
    when: "Oct 2024 to Oct 2025",
    summary:
      "Features for the company site and a lost-and-found app, with Jest tests, pull request reviews and technical documentation in a distributed team.",
  },
  {
    title: "Mobile Developer",
    company: "Axxend Corporation",
    place: "Accra, Ghana",
    when: "Aug 2024 to 2025",
    summary:
      "Fixed call delivery for a telemedicine app and released it on the Google Play Store and the Apple App Store.",
  },
  {
    title: "STEM Facilitator",
    company: "Makerplace",
    place: "Accra, Ghana",
    when: "Nov 2022 to Feb 2024",
    summary:
      "Taught and mentored learners from primary school to university, and supervised robotics and software projects from idea to working prototype.",
  },
  {
    title: "Web Developer",
    company: "Cambridge Center for Excellence",
    place: "Accra, Ghana",
    when: "Jun 2021 to Jun 2022",
    summary:
      "Backend functionality and database structures for an e-learning application, plus architecture design and documentation.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Backend",
    items: ["Python", "FastAPI", "SQLAlchemy", "Celery", "Node.js", "Express", "Fastify", "REST APIs"],
  },
  {
    group: "Frontend and mobile",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "React Native", "Flutter"],
  },
  {
    group: "AI applications",
    items: ["OpenAI and Anthropic SDKs", "Azure OpenAI", "Retrieval with pgvector", "Speech to text"],
  },
  {
    group: "Machine learning and data",
    items: ["Python", "NumPy", "SciPy", "scikit-learn", "TensorFlow", "Matplotlib", "Signal processing"],
  },
  {
    group: "Data stores",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    group: "Cloud and delivery",
    items: ["Docker", "Azure Linux VMs", "Nginx", "PM2", "GitHub Actions", "Git"],
  },
  {
    group: "Hardware",
    items: ["Arduino", "Micro:bit", "Filters and amplifiers", "Sensor interfacing"],
  },
];
