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
    company_name: "Metamask",
    logo_url: "assets/logos/metamask.webp",
    website_url: "https://metamask.co.in",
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
    name: "BCI HRMS",
    client: "BCI",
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
  {
    name: "Metal Façade Project Tracker",
    client: "Metamask",
    industry: "Metal façade · manufacturing & installation",
    role: "Solo builder",
    headline: "See **exactly where every customer project stands** — design, manufacturing or installation — live, without another status meeting.",
    impact: "One live view of every project, from design to installation.",
    questions: [
      "Do you have to sit in meetings just to find out where a project stands?",
      "Can you see right now which projects are stuck — at design, manufacturing or installation?",
      "Is your team coordinating design, factory and site work through calls and scattered messages?",
      "Do you control exactly who on your team can access which information?",
    ],
    problem:
      "Metal façade work is **design-intensive**, and the company handles both **manufacturing and installation** — so it means constant coordination between the client and the end customer. Management had to **attend meetings and chase updates**, and keeping an eye on **every single project** that way wasn't possible for the owner.",
    built:
      "A full **internal web app** that tracks every project end to end. See **which customer project is at which stage** — design, manufacturing or installation — and **where it's stuck**, all in one **live status view**. It uses **secure login**, and an **admin panel** to add or remove access and reset or update passwords. It installs on a phone as a **progressive web app**, so it feels like a personal app.",
    tech_tags: ["Web app", "PWA", "React", "Supabase", "Google Sheets", "API integrations"],
    under_the_hood: [
      "**Session-based login** for an internal-only tool — no public sign-up.",
      "**Admin panel** to add or remove user access and reset or update passwords.",
      "**Google Sheets connector** for the data the team already keeps in sheets.",
      "**Progressive web app (PWA)** — installable, app-like experience from the browser.",
    ],
    // TODO: screenshots: [3-4 files], testimonial + testimonial_name, video_url
  },
  {
    name: "WPC Jali Installation Tracker",
    client: "Ecoste",
    industry: "WPC jali · manufacturing & installation",
    role: "Solo builder",
    headline: "Know **where every site supervisor is**, what got installed today and what's blocking it — **without calling anyone**.",
    impact: "Client reported more repeat orders and higher customer satisfaction.",
    questions: [
      "Do you know where your site supervisors are right now — and whether they visited today?",
      "Can you see today's installation progress and site constraints without making a single call?",
      "Can your customer check the live status of their own project?",
      "If material arrives damaged at a site, can you trace where it happened?",
    ],
    problem:
      "The company **manufactures WPC jali** and moved into **installation**. Work runs **pan-India**, with a large field team that **never comes to the head office**. Management struggled to know **where each site supervisor was**, whether they **visited the site today**, what was **installed today**, and what was **holding the work up**.",
    built:
      "A **management dashboard** that puts the numbers in one place, so nobody has to **call every supervisor**: **supervisor visits**, the **daily installation report**, **today's site constraints**, **daily visit report (DPR) alerts**, **next-week planning**, **stock against plan**, and a **jali transport report** that shows where damage happened. The result: more **repeat orders**, happier customers and **more trust**.",
    // TODO: tech_tags, platforms (web / mobile), under_the_hood bullets,
    //       screenshots: [3-4 files], testimonial + testimonial_name, video_url
  },
  {
    name: "Dealership ERP & CRM",
    client: "Ecoste",
    industry: "Dealer sales · custom ERP & CRM",
    role: "Solo builder",
    headline: "From **Zoho chaos to a custom ERP & CRM** built around how you sell — now closing **5–8 dealers a month**.",
    impact: "No-show rate cut from 86% to 45% — now closing 5–8 dealers a month.",
    questions: [
      "Is your team's data scattered or messy in a tool that was never built around how you sell?",
      "Are most of the meetings your team books ending in no-shows?",
      "Do you know which stage every dealer lead is at — and what follow-up they get at each stage?",
      "Can you see each salesperson's KPIs and ROI, or does it turn into blame games and firefighting?",
      "Do you ever review how your salespeople actually pitch on calls?",
    ],
    problem:
      "The client ran sales on **Zoho**, but the **team's data was completely messed up**. Setters made calls their own way, with no link to what the presenters needed, and **86% of booked meetings were no-shows**. **Staff KPIs and ROI weren't tracked**, so there was **no consistent closing**, **blame games** and constant **firefighting**.",
    built:
      "A **custom, light ERP & CRM** built exactly around the client's requirement: **easy to use, easy to modify, scalable and secure**. The **full buyer journey is mapped**, and at each stage management decides the right **drip marketing or kit**. It tracks **staff commission on closures**, gives **staff-wise KPIs with a dashboard**, and uses a **Callyzer integration** to analyse and audit each salesperson's pitch.",
    under_the_hood: [
      "Started from a **vague brief** — worked out the **full inputs and flow** with the client and matched exactly what they wanted.",
      "**Callyzer integration** to analyse call pitches and audit salespeople on demand.",
      "Commission and KPI tracking built into the same system, so there is **one source of truth** instead of scattered data.",
    ],
    // TODO: tech_tags, platforms, screenshots: [3-4 files],
    //       testimonial + testimonial_name, video_url
  },
];
