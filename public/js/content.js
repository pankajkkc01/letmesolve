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
// Optional: client, industry, role, duration, problem, built, impact,
//           tech_tags (array), screenshot_url (file in public/assets/projects/),
//           video_url (YouTube / Vimeo link or .mp4 — adds a play button),
//           testimonial, testimonial_name, testimonial_linkedin_url
// Leave a field out (or null) and that part of the card simply doesn't render.
export const projects = [
  {
    name: "Ecoste HRMS",
    client: "Ecoste",
    industry: "HR & attendance",
    role: "Solo builder",
    problem:
      "Attendance ran on **thumb and card machines** fixed in the office. **Field staff** were invisible, employees **couldn't check their own attendance**, and **HR lost hours** collecting and fixing data.",
    built:
      "A **web app + mobile app** where staff **mark attendance from their phone with GPS**. See **exactly where field staff are**, view **daily and monthly attendance and leave in one click**, and run the full attendance pipeline with **no hardware**.",
    impact: "Used daily by ~300 staff — no punch machines, attendance in one click.",
    tech_tags: ["Web app", "Mobile app", "React", "Vite", "Supabase", "Vercel"],
    // TODO: screenshot_url, testimonial + testimonial_name (founder's real words), video_url
  },
];
