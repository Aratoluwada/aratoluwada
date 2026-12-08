// Project data. Everything shown on the page comes from here.
//
// status.kind:  "done"     filled dot  (live or complete)
//               "building" hollow dot  (in development)
//               "trial"    hollow dot  (experimental)
// categories:   which filter tabs the project appears under.
// flow:         optional id from flows.js, used for the system diagram.
// media.fit:    "top" crops from the top (screenshots), "center" for photos.

const work = (name) => `/assets/work/${name}.webp`;

export const projects = [
  {
    id: "gridwatch",
    role: "Built the dashboard and the ESP32 firmware that feeds it.",
    title: "Gridwatch",
    kind: "IoT solar monitoring",
    categories: ["hardware", "software"],
    status: { kind: "building", label: "In development" },
    progress: 80,
    featured: true,
    summary:
      "An IoT-based solar monitoring system. An ESP32 controller sends telemetry over MQTT to a web dashboard.",
    stack: ["esp32", "cpp", "mqtt", "js", "html", "css", "cirkit"],
    flow: "telemetry",
    links: [
      { label: "Open the dashboard", href: "https://gridwatch-dashboard-one.vercel.app/" },
      { label: "Dashboard code", href: "https://github.com/Aratoluwada/gridwatch-dashboard" },
    ],
    media: [
      {
        caption: "Bench",
        src: work("gridwatch-bench-meter"),
        w: 1400,
        h: 1050,
        fit: "center",
        alt: "An ESP32 on a breadboard next to a laptop and a multimeter on a workbench.",
      },
      {
        caption: "Firmware",
        src: work("gridwatch-bench-laptop"),
        w: 1400,
        h: 1050,
        fit: "center",
        alt: "A laptop showing code beside a breadboard circuit.",
      },
      {
        caption: "Dashboard",
        src: work("gridwatch-dashboard"),
        w: 1280,
        h: 607,
        fit: "top",
        alt: "The Gridwatch dashboard system overview screen.",
      },
    ],
  },
  {
    id: "safeclaim",
    role: "Built for a hackathon submission, with a recorded demo.",
    title: "SafeClaim AI",
    kind: "Civic fact-checking web app",
    categories: ["software"],
    status: { kind: "done", label: "Hackathon submission" },
    summary:
      "A fact-checking tool for Nigeria. It checks public-health scares, loan-app claims and benefit announcements against official circulars and gazettes, and shows the passage it relied on.",
    stack: [],
    links: [{ label: "Visit the site", href: "https://safeclaim.vercel.app" }],
    phones: [
      { src: work("safeclaim-m1"), w: 540, h: 1000, alt: "The SafeClaim AI home page on a phone, headline The trusted neighbour with the receipts." },
      { src: work("safeclaim-m2"), w: 540, h: 1000, alt: "A fact check on a phone showing a contradicted claim with the official source passage." },
      { src: work("safeclaim-m3"), w: 540, h: 1000, alt: "The official source repositories SafeClaim checks against, on a phone." },
    ],
    media: [
      {
        caption: "Home",
        src: work("safeclaim-home"),
        w: 1280,
        h: 678,
        fit: "top",
        alt: "The SafeClaim AI home page with the headline 'The trusted neighbour with the receipts'.",
      },
    ],
  },
  {
    id: "dispenser",
    title: "Beverage Dispenser",
    kind: "Embedded systems prototype",
    categories: ["hardware"],
    status: { kind: "done", label: "Prototype complete" },
    summary:
      "A multi-drink dispensing prototype controlled from a phone or another device, built around an ESP32 and an Arduino UNO.",
    stack: ["esp32", "arduino", "cpp", "html", "css", "js"],
    flow: "command",
    links: [],
    media: [],
  },
  {
    id: "luxecloset",
    role: "Personal project, still being built.",
    title: "LuxeCloset",
    kind: "Outfit and laundry tracker",
    categories: ["software"],
    status: { kind: "trial", label: "Experimental build" },
    progress: 59,
    summary:
      "An app for tracking daily outfits and laundry, with an AI-powered outfit selector.",
    stack: ["js"],
    links: [{ label: "Code", href: "https://github.com/Aratoluwada/LuxeCloset" }],
    media: [
      {
        caption: "Planner",
        src: work("luxecloset-planner"),
        w: 1280,
        h: 565,
        fit: "top",
        alt: "The LuxeCloset weekly planner screen.",
      },
    ],
  },
  {
    id: "chci",
    title: "City Harvest Church",
    kind: "Church website",
    categories: ["software"],
    status: { kind: "done", label: "Live" },
    summary:
      "The website for City Harvest Church International in Abeokuta: leadership, services and events, music with lyrics, and how to visit.",
    stack: [],
    links: [{ label: "Visit the site", href: "https://cityharvestchurchabk.vercel.app" }],
    media: [],
    phones: [
      { src: work("chci-m1"), w: 540, h: 1000, alt: "The City Harvest Church home page on a phone." },
      { src: work("chci-m2"), w: 540, h: 1000, alt: "Photo cards on the City Harvest Church website on a phone." },
      { src: work("chci-m3"), w: 540, h: 1000, alt: "The City Harvest Church music page on a phone, with lyrics search." },
    ],
  },
  {
    id: "tagstudio",
    title: "TAG Studio",
    kind: "Studio website",
    categories: ["software"],
    status: { kind: "done", label: "Live" },
    summary:
      "The website for TAG, a digital development studio that builds websites and web platforms for schools, churches, businesses and individuals.",
    stack: [],
    links: [{ label: "Visit the site", href: "https://tagstudio.tech" }],
    media: [],
    phones: [
      { src: work("tag-m1"), w: 540, h: 1000, alt: "The TAG Studio home page on a phone, headline We build what should exist." },
      { src: work("tag-m2"), w: 540, h: 1000, alt: "The TAG Studio selected work page on a phone." },
    ],
  },
  {
    id: "mev",
    title: "MEV",
    kind: "Medicine registration checker",
    categories: ["software"],
    status: { kind: "done", label: "Live" },
    summary:
      "A mobile-first tool that checks medicine packaging details against a snapshot of the NAFDAC registry, by photo, text or voice.",
    stack: [],
    links: [{ label: "Visit the site", href: "https://mev-gamma.vercel.app" }],
    media: [],
    phones: [
      { src: work("mev-m1"), w: 540, h: 1000, alt: "The MEV home page on a phone, headline Know what the records say." },
      { src: work("mev-m2"), w: 540, h: 1000, alt: "The MEV registry specimen card on a phone, marked demo data." },
      { src: work("mev-m3"), w: 540, h: 1000, alt: "MEV feature cards on a phone, including cloned registration number flagging." },
    ],
  },
  {
    id: "vio",
    title: "VIO (Voice It Out)",
    kind: "Student reporting platform",
    categories: ["software"],
    status: { kind: "trial", label: "Hackathon project" },
    summary:
      "A team hackathon project that lets Nigerian university students report academic problems privately. I built the student-facing pages in React.",
    stack: ["react", "vite", "js"],
    links: [{ label: "Visit the site", href: "http://102.209.46.226/" }],
    media: [],
    phones: [
      { src: work("vio-m1"), w: 540, h: 1000, alt: "The VIO home page on a phone, headline Every student deserves to be listened to." },
      { src: work("vio-m2"), w: 540, h: 1000, alt: "The VIO statuses section on a phone, explaining Collecting, Held, Cleared and Published." },
      { src: work("vio-m3"), w: 540, h: 1000, alt: "The VIO sign-in call to action on a phone." },
    ],
  },
  {
    id: "royalty",
    role: "Started as the school's graphic designer, then built the website and its registration flow.",
    title: "Royalty Hall Schools",
    kind: "School website with online registration",
    categories: ["software"],
    status: { kind: "done", label: "Live" },
    summary:
      "A responsive website with an online registration system, built and deployed for Royalty Hall Schools.",
    stack: ["html", "css", "js", "bootstrap"],
    links: [
      { label: "Visit the site", href: "https://royaltyhallschools.vercel.app/" },
      { label: "Code", href: "https://github.com/Aratoluwada/royaltyhallschools" },
    ],
    phones: [
      { src: work("royalty-m1"), w: 540, h: 1000, alt: "The Royalty Hall Schools home page on a phone with a photo carousel." },
      { src: work("royalty-m2"), w: 540, h: 1000, alt: "The Find us section with a map on a phone." },
      { src: work("royalty-m3"), w: 540, h: 1000, alt: "The core values section of the Royalty Hall Schools website on a phone." },
    ],
    media: [
      {
        caption: "Home",
        src: work("royalty-home"),
        w: 1280,
        h: 607,
        fit: "top",
        alt: "The Royalty Hall Schools home page.",
      },
      {
        caption: "About",
        src: work("royalty-about"),
        w: 1280,
        h: 601,
        fit: "top",
        alt: "The About page of the Royalty Hall Schools website.",
      },
      {
        caption: "Find us",
        src: work("royalty-contact"),
        w: 1280,
        h: 640,
        fit: "top",
        alt: "The Find us page with a map of the school's location.",
      },
    ],
  },
  {
    id: "siwes",
    role: "Designed and built it myself to present my SIWES report.",
    title: "SIWES Highlights",
    kind: "Technical report website",
    categories: ["software"],
    status: { kind: "done", label: "Live" },
    summary:
      "A website for my SIWES highlights, where visitors can read the story and download my technical report and presentation slides.",
    stack: ["html", "css", "js"],
    links: [
      { label: "Visit the site", href: "https://aratoluwada-siwes.vercel.app/" },
      { label: "Code", href: "https://github.com/Aratoluwada/aratoluwada-siwes" },
    ],
    phones: [
      { src: work("siwes-m1"), w: 540, h: 1000, alt: "The download page for the SIWES technical report and slides, on a phone." },
      { src: work("siwes-m2"), w: 540, h: 1000, alt: "The Gridwatch featured project on the SIWES website, on a phone." },
      { src: work("siwes-m3"), w: 540, h: 1000, alt: "The SIWES Technical Report landing section on a phone." },
    ],
    media: [
      {
        caption: "Report",
        src: work("siwes-hero"),
        w: 1280,
        h: 606,
        fit: "top",
        alt: "The SIWES Technical Report landing section.",
      },
      {
        caption: "Tracks",
        src: work("siwes-tracks"),
        w: 1280,
        h: 605,
        fit: "top",
        alt: "Four cards: software engineering, CAD and 3D modelling, solar installation and the Gridwatch IoT project.",
      },
      {
        caption: "Gallery",
        src: work("siwes-gallery"),
        w: 1280,
        h: 607,
        fit: "top",
        alt: "A training gallery of photos from the SIWES placement.",
      },
    ],
  },
];

// This website is a project too, and it is where React and Vite are used.
export const thisSite = {
  id: "site",
  title: "This website",
  kind: "Portfolio",
  status: { kind: "done", label: "You are here" },
  stack: ["react", "vite", "html", "css", "js"],
  links: [{ label: "Code", href: "https://github.com/Aratoluwada/aratoluwada" }],
};

// Technologies shown for a project. Any project with a code link also uses Git and GitHub.
export function projectTech(project) {
  const hasRepo = project.links.some((l) => l.href.startsWith("https://github.com/"));
  return hasRepo ? [...new Set([...project.stack, "git", "github"])] : project.stack;
}

export const mapProjects = [...projects, thisSite];
