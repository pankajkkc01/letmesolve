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

function renderWindow(project) {
  const label = escapeHtml(project.client || project.industry || project.name);
  const media = project.screenshot_url
    ? `<img src="${escapeHtml(project.screenshot_url)}" alt="${escapeHtml(project.name)} screenshot" loading="lazy" />`
    : `<div class="case-media-placeholder" aria-hidden="true">${escapeHtml((project.name || "?").charAt(0).toUpperCase())}</div>`;

  const impactBadge = project.impact
    ? `<span class="case-impact-badge">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>
        ${escapeHtml(project.impact)}
      </span>`
    : "";

  return `
    <div class="case-window">
      <div class="case-window-bar">
        <span class="case-window-dots" aria-hidden="true"><span></span><span></span><span></span></span>
        <span class="case-window-url">${label}</span>
      </div>
      <div class="case-media">
        ${media}
        ${renderPlayButton(project)}
        ${impactBadge}
      </div>
    </div>
  `;
}

/**
 * Video frame. A project with a `video_url` gets a play button over its
 * screenshot; clicking opens the walkthrough in a modal (see initVideoModal).
 * Accepts YouTube / Vimeo links or a direct .mp4/.webm file. Projects without
 * a video_url simply show no button, so videos can be added one by one later.
 */
function toEmbed(url) {
  try {
    const u = new URL(url, window.location.href);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1&rel=0` };
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") || u.pathname.split("/").pop();
      return { type: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
    }
    if (host === "vimeo.com") return { type: "iframe", src: `https://player.vimeo.com/video/${u.pathname.split("/").pop()}?autoplay=1` };
    if (/\.(mp4|webm)$/i.test(u.pathname)) return { type: "video", src: u.href };
  } catch (e) {
    /* fall through */
  }
  return null;
}

function renderPlayButton(project) {
  if (!project.video_url) return "";
  return `<button type="button" class="case-play" data-video="${escapeHtml(project.video_url)}" data-title="${escapeHtml(project.name)}" aria-label="Play walkthrough: ${escapeHtml(project.name)}">
      <span class="case-play-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="case-play-label">Watch walkthrough</span>
    </button>`;
}

let videoDialog;
function initVideoModal() {
  if (videoDialog) return;
  videoDialog = document.createElement("dialog");
  videoDialog.className = "video-modal";
  videoDialog.innerHTML = `<button type="button" class="video-modal-close" aria-label="Close video">&times;</button><div class="video-modal-stage"></div>`;
  document.body.appendChild(videoDialog);
  const stage = videoDialog.querySelector(".video-modal-stage");

  // Clearing the stage on close stops playback.
  videoDialog.addEventListener("close", () => { stage.innerHTML = ""; });
  videoDialog.addEventListener("click", (e) => {
    if (e.target === videoDialog || e.target.closest(".video-modal-close")) videoDialog.close();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".case-play");
    if (!btn) return;
    const embed = toEmbed(btn.dataset.video);
    if (!embed) return;
    const title = escapeHtml(btn.dataset.title);
    stage.innerHTML = embed.type === "video"
      ? `<video src="${escapeHtml(embed.src)}" controls autoplay playsinline></video>`
      : `<iframe src="${escapeHtml(embed.src)}" title="${title} walkthrough" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    videoDialog.showModal();
  });
}

function renderCard(project) {
  const meta = [project.client, project.industry].filter(Boolean).join(" · ");
  const roleYear = [project.role, project.duration].filter(Boolean).join(" · ");

  return `
    <article class="card case-card">
      ${renderWindow(project)}
      <div class="case-body">
        <div class="case-head">
          <h3 class="card-title">${escapeHtml(project.name)}</h3>
          ${meta ? `<span class="case-meta">${meta}</span>` : ""}
        </div>
        ${project.problem ? `<p class="case-block"><strong>Problem:</strong> ${richText(project.problem)}</p>` : ""}
        ${project.built ? `<p class="case-block"><strong>Built:</strong> ${richText(project.built)}</p>` : ""}
        ${renderTechTags(project.tech_tags)}
        ${roleYear ? `<p class="case-role">${escapeHtml(roleYear)}</p>` : ""}
        ${renderTestimonial(project)}
      </div>
    </article>
  `;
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

  initVideoModal();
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
