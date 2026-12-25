// Renders case studies into the public page's Work section.
// If there are no published projects, the static empty-state markup already
// in index.html is left alone — this file only ever adds cards, it never
// has to render "empty" itself.

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

// Escapes text, then turns **word** into <strong>word</strong> so copy in
// content.js can highlight key phrases.
function richText(value) {
  return escapeHtml(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function renderTechTags(tags) {
  if (!tags || tags.length === 0) return "";
  const chips = tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("");
  return `<div class="case-tags">${chips}</div>`;
}

function renderTestimonial(project) {
  if (!project.testimonial) return "";

  const name = escapeHtml(project.testimonial_name);
  const attribution = project.testimonial_name
    ? project.testimonial_linkedin_url
      ? `<a href="${escapeHtml(project.testimonial_linkedin_url)}" target="_blank" rel="noopener">${name}</a>`
      : name
    : "";

  return `
    <blockquote class="case-testimonial">
      <p>&ldquo;${escapeHtml(project.testimonial)}&rdquo;</p>
      ${attribution ? `<footer>${attribution}</footer>` : ""}
    </blockquote>
  `;
}

/**
 * Video: accepts YouTube / Vimeo links or a direct .mp4/.webm file.
 * Returns null for anything else so a bad link renders nothing.
 */
function toEmbed(url) {
  try {
    const u = new URL(url, window.location.href);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?rel=0` };
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
    }
    if (host === "vimeo.com") return { type: "iframe", src: `https://player.vimeo.com/video/${u.pathname.split("/").pop()}` };
    if (/\.(mp4|webm)$/i.test(u.pathname)) return { type: "video", src: u.href };
  } catch (e) {
    /* fall through */
  }
  return null;
}

// ---------------------------------------------------------------------------
// Screenshot slider: changes by itself, with left/right arrows. Used on the
// tile and again inside the popup. `screenshots` is an array of file paths;
// the older single `screenshot_url` still works as a one-image list.
// ---------------------------------------------------------------------------

function projectShots(project) {
  if (project.screenshots && project.screenshots.length) return project.screenshots;
  return project.screenshot_url ? [project.screenshot_url] : [];
}

function renderSlides(project) {
  const shots = projectShots(project);
  if (shots.length === 0) {
    return `<div class="case-media-placeholder" aria-hidden="true">${escapeHtml((project.name || "?").charAt(0).toUpperCase())}</div>`;
  }

  const imgs = shots
    .map(
      (src, i) =>
        `<img class="slide${i === 0 ? " is-active" : ""}" src="${escapeHtml(src)}" alt="${escapeHtml(project.name)} screenshot ${i + 1} of ${shots.length}" ${i === 0 ? "" : 'loading="lazy"'} />`
    )
    .join("");
  if (shots.length === 1) return imgs;

  const dots = shots.map((_, i) => `<span class="slider-dot${i === 0 ? " is-active" : ""}"></span>`).join("");
  return `
    ${imgs}
    <button type="button" class="slider-arrow slider-prev" data-slide-dir="-1" aria-label="Previous screenshot">&#8249;</button>
    <button type="button" class="slider-arrow slider-next" data-slide-dir="1" aria-label="Next screenshot">&#8250;</button>
    <div class="slider-dots" aria-hidden="true">${dots}</div>
  `;
}

function goToSlide(slider, step) {
  const slides = slider.querySelectorAll(".slide");
  if (slides.length < 2) return;
  const dots = slider.querySelectorAll(".slider-dot");
  const current = [...slides].findIndex((el) => el.classList.contains("is-active"));
  const next = (current + step + slides.length) % slides.length;
  slides[current].classList.remove("is-active");
  dots[current]?.classList.remove("is-active");
  slides[next].classList.add("is-active");
  dots[next]?.classList.add("is-active");
  slides[next].loading = "eager";
}

const SLIDE_MS = 4000;
let slidersReady = false;

function initSliders() {
  if (slidersReady) return;
  slidersReady = true;

  // Arrows. Recording the click time stops auto-advance from fighting the user.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-slide-dir]");
    if (!btn) return;
    const slider = btn.closest(".slider");
    slider.dataset.touched = String(Date.now());
    goToSlide(slider, Number(btn.dataset.slideDir));
  });

  // Auto-advance. Skipped for reduced-motion users, hidden tabs, and any
  // slider the mouse is over or that has keyboard focus inside it.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  setInterval(() => {
    if (document.hidden) return;
    document.querySelectorAll(".slider").forEach((slider) => {
      if (slider.matches(":hover, :focus-within")) return;
      if (Date.now() - Number(slider.dataset.touched || 0) < SLIDE_MS * 1.5) return;
      goToSlide(slider, 1);
    });
  }, SLIDE_MS);
}

// ---------------------------------------------------------------------------
// Tile: only the attention-grabbing part. Everything else lives in the popup.
// ---------------------------------------------------------------------------

function renderWindow(project, index) {
  const label = escapeHtml(project.client || project.industry || project.name);
  const impactBadge = project.impact
    ? `<span class="case-impact-badge">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>
        ${escapeHtml(project.impact)}
      </span>`
    : "";

  const play = project.video_url
    ? `<span class="case-play-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>`
    : "";

  return `
    <div class="case-window">
      <div class="case-window-bar">
        <span class="case-window-dots" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="case-window-url">${label}</span>
      </div>
      <div class="case-media slider">
        ${renderSlides(project)}
        <button type="button" class="case-open-media" data-dive="${index}" tabindex="-1" aria-hidden="true">${play}</button>
        ${impactBadge}
      </div>
    </div>
  `;
}

function renderCard(project, index) {
  const meta = [project.client, project.industry].filter(Boolean).join(" · ");

  return `
    <article class="card case-card">
      ${renderWindow(project, index)}
      <div class="case-body">
        <div class="case-head">
          <h3 class="card-title">${escapeHtml(project.name)}</h3>
          ${meta ? `<span class="case-meta">${escapeHtml(meta)}</span>` : ""}
        </div>
        ${project.headline ? `<p class="case-hook">${richText(project.headline)}</p>` : ""}
        ${renderTestimonial(project)}
        <button type="button" class="btn btn-secondary case-dive-btn" data-dive="${index}" aria-haspopup="dialog">Get a deeper dive <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `;
}

// ---------------------------------------------------------------------------
// Popup: "deeper dive" for one project.
// ---------------------------------------------------------------------------

function renderDive(project) {
  const meta = [project.client, project.industry].filter(Boolean).join(" · ");
  const embed = project.video_url ? toEmbed(project.video_url) : null;
  const title = escapeHtml(project.name);
  const shots = projectShots(project);

  const questions =
    project.questions && project.questions.length
      ? `<section class="dive-section dive-questions">
          <h4>Sound familiar?</h4>
          <ul>${project.questions.map((q) => `<li>${escapeHtml(q)}</li>`).join("")}</ul>
        </section>`
      : "";

  const video = embed
    ? `<section class="dive-section">
        <h4>See it working</h4>
        <div class="dive-video">${
          embed.type === "video"
            ? `<video src="${escapeHtml(embed.src)}" controls playsinline preload="metadata"></video>`
            : `<iframe src="${escapeHtml(embed.src)}" title="${title} walkthrough" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
        }</div>
      </section>`
    : "";

  const story = [
    project.problem ? `<p><strong>The problem:</strong> ${richText(project.problem)}</p>` : "",
    project.built ? `<p><strong>What I built:</strong> ${richText(project.built)}</p>` : "",
  ].join("");

  const hoodItems = (project.under_the_hood || []).map((i) => `<li>${richText(i)}</li>`).join("");
  const hasHood = hoodItems || (project.tech_tags && project.tech_tags.length);
  const hood = hasHood
    ? `<details class="dive-hood">
        <summary>Under the hood <span>for engineers &amp; hiring managers</span></summary>
        ${renderTechTags(project.tech_tags)}
        ${hoodItems ? `<ul>${hoodItems}</ul>` : ""}
      </details>`
    : "";

  return `
    <header class="dive-header">
      ${meta ? `<span class="case-meta">${escapeHtml(meta)}</span>` : ""}
      <h3 id="dive-title">${title}</h3>
      ${project.headline ? `<p class="dive-lead">${richText(project.headline)}</p>` : ""}
    </header>
    ${shots.length ? `<div class="dive-media slider">${renderSlides(project)}</div>` : ""}
    ${questions}
    ${video}
    ${story ? `<section class="dive-section dive-story">${story}</section>` : ""}
    ${renderTestimonial(project)}
    ${hood}
    <div class="dive-cta">
      <p>Dealing with something similar?</p>
      <button type="button" class="btn btn-primary" data-dive-contact>Tell me about it</button>
    </div>
  `;
}

let diveDialog;
let diveBody;
let diveProjects = [];

function initDiveModal() {
  if (diveDialog) return;
  diveDialog = document.createElement("dialog");
  diveDialog.className = "dive-modal";
  diveDialog.setAttribute("aria-labelledby", "dive-title");
  diveDialog.innerHTML = `<button type="button" class="dive-close" aria-label="Close">&times;</button><div class="dive-body"></div>`;
  document.body.appendChild(diveDialog);
  diveBody = diveDialog.querySelector(".dive-body");

  // Clearing the body on close also stops any playing video.
  diveDialog.addEventListener("close", () => { diveBody.innerHTML = ""; });

  diveDialog.addEventListener("click", (e) => {
    if (e.target === diveDialog || e.target.closest(".dive-close")) return diveDialog.close();

    if (e.target.closest("[data-dive-contact]")) {
      const name = diveDialog.dataset.project;
      diveDialog.close();
      const problem = document.getElementById("problem");
      if (problem && !problem.value.trim()) problem.value = `I saw your ${name} project and have a similar problem: `;
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      problem?.focus({ preventScroll: true });
    }
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-dive]");
    if (!trigger) return;
    const project = diveProjects[Number(trigger.dataset.dive)];
    if (!project) return;
    diveDialog.dataset.project = project.name;
    diveBody.innerHTML = renderDive(project);
    diveBody.scrollTop = 0;
    diveDialog.showModal();
  });
}

/**
 * Fades each case-study tile in as it scrolls into view. Skipped entirely
 * for prefers-reduced-motion — tiles just appear at full opacity instead.
 */
function initCardReveal(list) {
  const cards = list.querySelectorAll(".case-card");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach((card) => observer.observe(card));
}

/**
 * Renders the "Trusted by" logo strip from published client_logos rows.
 * Independent of case studies — see docs/supabase-schema.sql. No-op
 * (leaves the element empty) if there are none.
 */
export function renderClientLogos(logos) {
  const container = document.getElementById("logo-marquee");
  if (!container || !logos || logos.length === 0) return;

  // `isCopy` marks the duplicate set: hidden from screen readers and skipped by
  // Tab, so keyboard users move through each logo once.
  const logoImg = (logo, isCopy) => {
    const name = escapeHtml(logo.company_name);
    const img = `<img src="${escapeHtml(logo.logo_url)}" alt="${name}" loading="lazy" />`;
    if (!logo.website_url) return `<span class="logo-tile"${isCopy ? ' aria-hidden="true"' : ""}>${img}</span>`;

    const copyAttrs = isCopy ? ' aria-hidden="true" tabindex="-1"' : "";
    return `<a class="logo-tile logo-tile-link" href="${escapeHtml(logo.website_url)}" target="_blank" rel="noopener noreferrer" aria-label="${name} (opens website in a new tab)"${copyAttrs}>${img}</a>`;
  };

  // Duplicated so the CSS animation (translateX(-50%)) loops seamlessly.
  const track = [...logos.map((l) => logoImg(l, false)), ...logos.map((l) => logoImg(l, true))].join("");
  container.innerHTML = `<div class="logo-marquee-track">${track}</div>`;
}

const EMPTY_WORK_HTML = `
  <div class="empty-state">
    <p class="empty-state-title">Case studies are coming soon</p>
    <p class="empty-state-text">
      I'm publishing finished client work here as projects wrap up.
      Want to be one of the first? <a class="contact-link" href="#contact">Get in touch</a>.
    </p>
  </div>`;

/**
 * Replaces the Work section's list with rendered case studies, or the empty
 * state when there are none.
 */
export function renderProjects(projects) {
  const list = document.getElementById("work-list");
  if (!list) return;
  if (!projects || projects.length === 0) {
    list.innerHTML = EMPTY_WORK_HTML;
    return;
  }

  diveProjects = projects;
  initDiveModal();
  initSliders();
  const cardsHtml = projects.map(renderCard).join("");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    // No auto-scroll for reduced-motion users — wrap into a static grid instead
    // of a track, so every card stays reachable without relying on animation.
    list.classList.add("work-list-static");
    list.innerHTML = cardsHtml;
    initCardReveal(list);
  } else {
    // Duplicated so the CSS animation (translateX(-50%)) loops seamlessly.
    list.innerHTML = `<div class="work-track">${cardsHtml}${cardsHtml}</div>`;
    initCardReveal(list.querySelector(".work-track"));
  }
}
