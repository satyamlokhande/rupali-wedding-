/**
 * Rupali & Darshit (Satish) — Wedding Invitation Interactivity
 * All editable details live in config.js (window.WEDDING_CONFIG).
 */
(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  if (!CFG) return;

  const STORAGE_KEY_RSVP = "rupali_darshit_rsvps_v2";

  /* ---------------------------------------------------------
     1. Utility helpers
     --------------------------------------------------------- */
  const getByPath = (obj, path) =>
    path.split(".").reduce((acc, key) => (acc != null ? acc[key] : undefined), obj);

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const toCalendarUTC = (isoStr) => {
    const d = new Date(isoStr);
    const pad = (n) => String(n).padStart(2, "0");
    return (
      d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) +
      "T" +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) +
      "Z"
    );
  };

  let toastTimer = null;
  const showToast = (msg) => {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2700);
  };

  /* ---------------------------------------------------------
     2. Hydrate text & links from config.js
     --------------------------------------------------------- */
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const val = getByPath(CFG, el.getAttribute("data-bind"));
    if (typeof val === "string") el.textContent = val;
  });

  const venueDirBtn = document.getElementById("venueDirectionsBtn");
  if (venueDirBtn && CFG.venue?.mapsUrl) {
    venueDirBtn.href = CFG.venue.mapsUrl;
  }

  const venueEmbed = document.getElementById("venueMapEmbed");
  if (venueEmbed && CFG.venue?.embedQuery) {
    venueEmbed.src =
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(CFG.venue.embedQuery) +
      "&t=&z=15&ie=UTF8&iwloc=&output=embed";
  }

  /* ---------------------------------------------------------
     3. Render Wedding Events & Calendar Actions
     --------------------------------------------------------- */
  const buildGoogleCalUrl = (cal) => {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: cal.title,
      dates: `${toCalendarUTC(cal.startISO)}/${toCalendarUTC(cal.endISO)}`,
      details: cal.description,
      location: cal.location
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const escapeICS = (text) =>
    String(text)
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");

  const downloadICS = (eventObj) => {
    const cal = eventObj.calendar;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Rupali and Darshit Wedding//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${eventObj.id}-2027@rupalidarshit.wedding`,
      `DTSTAMP:${toCalendarUTC(new Date().toISOString())}`,
      `DTSTART:${toCalendarUTC(cal.startISO)}`,
      `DTEND:${toCalendarUTC(cal.endISO)}`,
      `SUMMARY:${escapeICS(cal.title)}`,
      `DESCRIPTION:${escapeICS(cal.description)}`,
      `LOCATION:${escapeICS(cal.location)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${eventObj.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Saved "${eventObj.title}" (.ics) to calendar`);
  };

  const calendarIcon = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
    </svg>`;

  const pinIcon = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
    </svg>`;

  const downloadIcon = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>
    </svg>`;

  const eventsList = document.getElementById("eventsList");
  if (eventsList && Array.isArray(CFG.events)) {
    eventsList.innerHTML = CFG.events
      .map((ev, index) => {
        const gcalUrl = buildGoogleCalUrl(ev.calendar);
        const featuredClass = index === 1 ? " event-item--featured" : "";
        const numLabel = escapeHTML(ev.number || String(index + 1).padStart(2, "0"));
        const tithiHTML = ev.hinduCalendar
          ? `<p class="event-tithi">Hindu Calendar: ${escapeHTML(ev.hinduCalendar)}</p>`
          : "";
        const mapBtnHTML = ev.mapsUrl
          ? `<a href="${escapeHTML(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-chip">
               ${pinIcon}
               <span>${escapeHTML(ev.mapsLabel || "Get Directions")}</span>
             </a>`
          : "";

        return `
          <div class="event-item${featuredClass}" id="event-${escapeHTML(ev.id)}">
            <div class="event-top-row">
              <span class="event-num">${numLabel}</span>
              <span class="event-badge">${escapeHTML(ev.badge || "")}</span>
            </div>
            <h3 class="event-title">${escapeHTML(ev.title)}</h3>
            ${tithiHTML}
            <ul class="event-meta">
              <li><strong>Date:</strong> ${escapeHTML(ev.dateDisplay)}</li>
              <li><strong>Time:</strong> ${escapeHTML(ev.timeDisplay)}</li>
              <li><strong>Venue:</strong> ${escapeHTML(ev.subNote || "")}</li>
            </ul>
            <div class="event-actions">
              <a href="${escapeHTML(gcalUrl)}" target="_blank" rel="noopener noreferrer" class="btn-chip btn-chip--gold">
                ${calendarIcon}
                <span>Add to Calendar</span>
              </a>
              <button type="button" class="btn-chip" data-ics-id="${escapeHTML(ev.id)}">
                ${downloadIcon}
                <span>Save the Date (.ics)</span>
              </button>
              ${mapBtnHTML}
            </div>
          </div>
        `;
      })
      .join("");

    eventsList.querySelectorAll("[data-ics-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = CFG.events.find((e) => e.id === btn.dataset.icsId);
        if (found) downloadICS(found);
      });
    });
  }

  /* ---------------------------------------------------------
     4. Opening Envelope / Curtain Reveal
     --------------------------------------------------------- */
  const cover = document.getElementById("coverOverlay");
  const openBtn = document.getElementById("openInviteBtn");
  const replayBtn = document.getElementById("replayCoverBtn");
  const mainContent = document.getElementById("mainContent");

  const openInvitation = () => {
    document.body.classList.remove("cover-active");
    document.body.classList.add("cover-dismissed");
    cover?.classList.add("is-opened");
    cover?.setAttribute("aria-hidden", "true");
    window.scrollTo({ top: 0, behavior: "instant" });
    syncScrollUI();
    mainContent?.focus({ preventScroll: true });
  };

  const showCover = () => {
    cover?.removeAttribute("aria-hidden");
    cover?.classList.remove("is-opened");
    document.body.classList.add("cover-active");
    document.body.classList.remove("cover-dismissed", "is-scrolled");
    openBtn?.focus();
  };

  openBtn?.addEventListener("click", openInvitation);
  replayBtn?.addEventListener("click", showCover);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("cover-active")) {
      openInvitation();
    }
  });

  /* ---------------------------------------------------------
     5. Gentle Floating Peach-Coral Petals
     --------------------------------------------------------- */
  const petalsLayer = document.getElementById("petalsLayer");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (petalsLayer && !reducedMotion) {
    const petalCount = window.innerWidth < 600 ? 11 : 18;
    for (let i = 0; i < petalCount; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      const size = 9 + Math.random() * 9;
      p.style.width = `${size.toFixed(0)}px`;
      p.style.height = `${(size * 0.72).toFixed(0)}px`;
      p.style.animationDuration = `${(11 + Math.random() * 10).toFixed(1)}s`;
      p.style.animationDelay = `${(-Math.random() * 18).toFixed(1)}s`;
      p.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(0)}px`);
      p.style.setProperty("--spin", `${(Math.random() * 260 + 180).toFixed(0)}deg`);
      petalsLayer.appendChild(p);
    }
  }

  /* ---------------------------------------------------------
     6. Live Countdown Timer (IST Target — Feb 3, 2027, 11:34 AM IST)
     --------------------------------------------------------- */
  const targetMs = new Date(CFG.weddingDateISO).getTime();
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMins = document.getElementById("cdMins");
  const cdSecs = document.getElementById("cdSecs");
  const cdCaption = document.getElementById("countdownCaption");

  const pad2 = (n) => String(Math.max(0, n)).padStart(2, "0");

  const updateCountdown = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (cdDays) cdDays.textContent = "00";
      if (cdHours) cdHours.textContent = "00";
      if (cdMins) cdMins.textContent = "00";
      if (cdSecs) cdSecs.textContent = "00";
      if (cdCaption) cdCaption.textContent = "Celebrating together today — With heartfelt blessings!";
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    if (cdDays) cdDays.textContent = String(days);
    if (cdHours) cdHours.textContent = pad2(hours);
    if (cdMins) cdMins.textContent = pad2(mins);
    if (cdSecs) cdSecs.textContent = pad2(secs);
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------
     7. Scroll Fade-In Reveal & Active Floating Nav Highlight
     --------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -16px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  const navLinks = document.querySelectorAll(".floating-nav a");
  const sections = Array.from(navLinks)
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  function syncScrollUI() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (!sections.length) return;
    let activeId = sections[0].id;
    const marker = y + window.innerHeight * 0.36;
    if (y >= 120) {
      for (const sec of sections) {
        const top = sec.getBoundingClientRect().top + y;
        if (top <= marker) {
          activeId = sec.id;
        }
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", syncScrollUI, { passive: true });
  window.addEventListener("resize", syncScrollUI, { passive: true });
  syncScrollUI();

  /* ---------------------------------------------------------
     8. Ambient Instrumental Wedding Music Toggle
        Soft Raag Yaman-inspired plucked notes & tanpura drone
        (muted by default; respects browser autoplay policy)
     --------------------------------------------------------- */
  const audioBtn = document.getElementById("audioToggle");
  let audioCtx = null;
  let masterGain = null;
  let delayNode = null;
  let melodyTimer = null;
  let isPlaying = false;
  let noteStep = 0;

  // Soft Raag Yaman inspired notes (Sa Re Ga Ma# Pa Dha Ni Sa')
  const scaleNotes = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];
  const pattern = [0, 2, 4, 3, 2, 1, 0, 4, 5, 4, 3, 2, 7, 5, 4, 2, 4, 6, 7, 6, 5, 4, 3, 2];

  const ensureAudioGraph = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.85;

      // Subtle warm echo tail
      delayNode = audioCtx.createDelay(1.0);
      delayNode.delayTime.value = 0.38;
      const feedback = audioCtx.createGain();
      feedback.gain.value = 0.24;
      const echoFilter = audioCtx.createBiquadFilter();
      echoFilter.type = "lowpass";
      echoFilter.frequency.value = 950;

      delayNode.connect(echoFilter);
      echoFilter.connect(feedback);
      feedback.connect(delayNode);
      echoFilter.connect(masterGain);

      masterGain.connect(audioCtx.destination);
    }
    return true;
  };

  const playSoftPluck = (freq, duration = 2.8, gainPeak = 0.042, sendToDelay = true) => {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const harm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    harm.type = "sine";
    harm.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1450, now);
    filter.frequency.exponentialRampToValueAtTime(380, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    harm.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    if (sendToDelay && delayNode) {
      gain.connect(delayNode);
    }

    osc.start(now);
    harm.start(now);
    osc.stop(now + duration + 0.08);
    harm.stop(now + duration + 0.08);
  };

  const pauseLoop = () => {
    clearInterval(melodyTimer);
    melodyTimer = null;
  };

  const stopMusic = () => {
    isPlaying = false;
    pauseLoop();
    audioBtn?.classList.remove("is-playing");
    audioBtn?.setAttribute("aria-pressed", "false");
    audioBtn?.setAttribute("aria-label", "Play gentle instrumental wedding music");
  };

  const startLoop = () => {
    pauseLoop();
    const tick = () => {
      if (!isPlaying || document.hidden) return;
      const idx = pattern[noteStep % pattern.length];
      playSoftPluck(scaleNotes[idx], 2.7, 0.04, true);
      if (noteStep % 4 === 0) {
        playSoftPluck(130.81, 4.6, 0.022, false); // Sa drone
      }
      if (noteStep % 8 === 4) {
        playSoftPluck(196.0, 3.8, 0.015, false); // Pa drone
      }
      noteStep += 1;
    };
    tick();
    melodyTimer = setInterval(tick, 1380);
  };

  const startMusic = async () => {
    if (!ensureAudioGraph()) {
      showToast("Ambient music is not supported in this browser.");
      return;
    }
    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }
    isPlaying = true;
    audioBtn?.classList.add("is-playing");
    audioBtn?.setAttribute("aria-pressed", "true");
    audioBtn?.setAttribute("aria-label", "Mute ambient wedding music");
    startLoop();
  };

  audioBtn?.addEventListener("click", () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!isPlaying) return;
    if (document.hidden) {
      pauseLoop();
    } else if (audioCtx && audioCtx.state === "running") {
      startLoop();
    }
  });

  /* ---------------------------------------------------------
     9. RSVP Form, Blessings Wall & WhatsApp / Copy Sharing
     --------------------------------------------------------- */
  const form = document.getElementById("rsvpForm");
  const guestCountInput = document.getElementById("guestCount");
  const guestCountGroup = document.getElementById("guestCountGroup");
  const guestDec = document.getElementById("guestDec");
  const guestInc = document.getElementById("guestInc");
  const formError = document.getElementById("formError");
  const confirmation = document.getElementById("rsvpConfirmation");
  const confirmSummary = document.getElementById("confirmSummary");
  const editRsvpBtn = document.getElementById("editRsvpBtn");
  const wishesEmpty = document.getElementById("wishesEmpty");
  const wishesList = document.getElementById("wishesList");
  const whatsappRsvpBtn = document.getElementById("whatsappRsvpBtn");
  const shareWhatsappBtn = document.getElementById("shareWhatsappBtn");
  const quickShareBtn = document.getElementById("quickShareBtn");
  const copyLinkBtn = document.getElementById("copyLinkBtn");

  const getAttendingValue = () =>
    form?.querySelector('input[name="attending"]:checked')?.value || "yes";

  const syncGuestVisibility = () => {
    if (!guestCountGroup) return;
    guestCountGroup.hidden = getAttendingValue() !== "yes";
  };

  form?.querySelectorAll('input[name="attending"]').forEach((r) => {
    r.addEventListener("change", syncGuestVisibility);
  });

  guestDec?.addEventListener("click", () => {
    const val = Math.max(1, parseInt(guestCountInput.value, 10) - 1);
    guestCountInput.value = String(val);
  });

  guestInc?.addEventListener("click", () => {
    const val = Math.min(15, parseInt(guestCountInput.value, 10) + 1);
    guestCountInput.value = String(val);
  });

  const loadWishes = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_RSVP) || "[]");
    } catch {
      return [];
    }
  };

  const renderWishes = () => {
    const items = loadWishes();
    if (!wishesList || !wishesEmpty) return;
    if (!items.length) {
      wishesEmpty.hidden = false;
      wishesList.hidden = true;
      return;
    }
    wishesEmpty.hidden = true;
    wishesList.hidden = false;
    wishesList.innerHTML = items
      .slice(0, 10)
      .map(
        (item) => `
          <li class="wish-item">
            <div class="wish-header">
              <span class="wish-name">${escapeHTML(item.name)}</span>
              <span class="wish-status">${
                item.attending === "yes"
                  ? `Attending (${escapeHTML(item.guests)})`
                  : "Sending Blessings"
              }</span>
            </div>
            ${
              item.wish
                ? `<p class="wish-text">&ldquo;${escapeHTML(item.wish)}&rdquo;</p>`
                : ""
            }
          </li>
        `
      )
      .join("");
  };

  const showConfirmation = (entry) => {
    if (!form || !confirmation || !confirmSummary) return;
    form.hidden = true;
    confirmation.hidden = false;
    confirmSummary.textContent =
      entry.attending === "yes"
        ? `We look forward to welcoming ${entry.name} (${entry.guests} ${
            Number(entry.guests) === 1 ? "guest" : "guests"
          }) on Wednesday, 3rd February 2027.`
        : `Thank you for your warm blessings, ${entry.name}. You will be warmly remembered on our special day.`;
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const wish = document.getElementById("guestWish").value.trim();
    const attending = getAttendingValue();
    const guests = attending === "yes" ? parseInt(guestCountInput.value, 10) || 1 : 0;

    if (!name) {
      formError.textContent = "Please enter your name to save your RSVP.";
      formError.hidden = false;
      document.getElementById("guestName").focus();
      return;
    }
    formError.hidden = true;

    const entry = {
      name,
      attending,
      guests,
      wish,
      savedAt: new Date().toISOString()
    };

    const existing = loadWishes().filter(
      (i) => i.name.toLowerCase() !== name.toLowerCase()
    );
    existing.unshift(entry);
    try {
      localStorage.setItem(STORAGE_KEY_RSVP, JSON.stringify(existing.slice(0, 25)));
    } catch {
      /* ignore storage quota failures */
    }

    renderWishes();
    showConfirmation(entry);
    showToast("Thank you! Your RSVP & blessing are saved.");
  });

  editRsvpBtn?.addEventListener("click", () => {
    confirmation.hidden = true;
    form.hidden = false;
  });

  const openWhatsAppWith = (message) => {
    const phone = (CFG.rsvp?.whatsappNumber || "").replace(/\D/g, "");
    const base = phone ? `https://wa.me/${phone}` : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const shareInvite = () => {
    const shareUrl = window.location.href.startsWith("http")
      ? `\n\nView invitation: ${window.location.href}`
      : "";
    openWhatsAppWith(`${CFG.rsvp.defaultMessage}${shareUrl}`);
  };

  whatsappRsvpBtn?.addEventListener("click", () => {
    const name = document.getElementById("guestName").value.trim() || "Guest";
    const attending = getAttendingValue();
    const guests = attending === "yes" ? parseInt(guestCountInput.value, 10) || 1 : 0;
    const wish = document.getElementById("guestWish").value.trim();

    const lines = [
      "Namaskar! RSVP for Rupali & Darshit (Satish)'s Wedding:",
      `Name: ${name}`,
      attending === "yes"
        ? `Status: Joyfully Attending (${guests} ${guests === 1 ? "guest" : "guests"})`
        : "Status: Sending heartfelt blessings"
    ];
    if (wish) lines.push(`Blessing: ${wish}`);
    openWhatsAppWith(lines.join("\n"));
  });

  shareWhatsappBtn?.addEventListener("click", shareInvite);
  quickShareBtn?.addEventListener("click", shareInvite);

  copyLinkBtn?.addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url);
        showToast("Invitation link copied!");
        return;
      } catch {
        /* fallback below */
      }
    }
    showToast("Copy the address bar link to share");
  });

  renderWishes();
})();
