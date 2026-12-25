// Site content, edited by hand. This replaces the old /admin panel + database:
// to add a client logo or a case study, add an entry below, drop the image in
// public/assets/, commit, and push — Vercel redeploys automatically.
//
// ORDER = display order (first item shows first).

// ---------------------------------------------------------------------------
// "Trusted by" logo strip
// ---------------------------------------------------------------------------
// company_name  required — used as the image alt text and link label
// logo_url      required — file in public/assets/logos/ (png / webp / avif / svg)
// website_url   optional — when set, the logo links to it in a new tab
export const clientLogos = [
  {
    company_name: "BCI",
    logo_url: "assets/logos/bci.png",
    website_url: null, // TODO: add Business Coaching India's website
  },
  {
    company_name: "SIG Systems Pvt. Ltd.",
    logo_url: "assets/logos/sig-systems.png",
    website_url: "https://www.sigsystems.com",
  },
  {
    company_name: "ecoste",
    logo_url: "assets/logos/ecoste.png",
    website_url: "https://ecoste.in", // TODO: confirm this is the right address
  },
  {
    company_name: "metamask",
    logo_url: "assets/logos/metamask.webp",
    website_url: "https://metamask.io",
  },
  {
    company_name: "BookLeaf Publishing",
    logo_url: "assets/logos/bookleaf-publishing.avif",
    website_url: "https://www.bookleafpub.in",
  },
  {
    company_name: "Central Hotels",
    logo_url: "assets/logos/central-hotels.avif",
    website_url: null, // TODO: add Central Hotels' website
  },
];

// ---------------------------------------------------------------------------
// Case studies
// ---------------------------------------------------------------------------
// Required: name
// Tile (what everyone sees): name, client, industry, headline, impact,
//           screenshots (array of 3-4 files in public/assets/projects/ — they
//           change by themselves, with left/right arrows, on tile and popup),
//           testimonial, testimonial_name, testimonial_linkedin_url
// "Get a deeper dive" popup: questions (array), video_url (YouTube / Vimeo
//           link or .mp4), problem, built, tech_tags (array),
//           under_the_hood (array of short bullets)
// Use **double stars** in headline / problem / built / under_the_hood to bold.
// Leave a field out (or null) and that part simply doesn't render.
export const projects = [
  {
    name: "Ecoste HRMS",
    client: "Ecoste",
    industry: "HR & attendance",
    role: "Solo builder",
    headline: "Know **where every field employee is** — without buying a single punch machine.",
    impact: "Used daily by ~300 staff — attendance in one click.",
    questions: [
      "Do you have staff working outside the office — and can you see where they are right now?",
      "Are you still paying for punch machines, or chasing attendance on paper and WhatsApp?",
      "Can every employee check their own attendance and leave without asking HR?",
      "How many hours does HR spend each month collecting and fixing attendance data?",
    ],
    problem:
      "Attendance ran on **thumb and card machines** fixed in the office. **Field staff** were invisible, employees **couldn't check their own attendance**, and **HR lost hours** collecting and fixing data.",
    built:
      "A **web app + mobile app** where staff **mark attendance from their phone with GPS**. See **exactly where field staff are**, view **daily and monthly attendance and leave in one click**, and run the full attendance pipeline with **no hardware**.",
    tech_tags: ["Web app", "Mobile app", "React", "Vite", "Supabase", "Vercel"],
    // TODO: screenshots: [3-4 files], testimonial + testimonial_name (founder's real words),
    //       video_url, under_the_hood bullets (1-2 hard technical decisions)
  },
];
