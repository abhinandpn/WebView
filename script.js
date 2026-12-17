const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Scroll Reveal Animations with smooth organic stagger
const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach((element, idx) => {
  const stagger = (idx % 4) * 90;
  element.style.setProperty("--reveal-delay", `${stagger}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

// Live Scroll Progress & Subtle Hero Parallax
const scrollProgress = document.getElementById("scrollProgress");
const heroFarHill = document.getElementById("heroFarHill");
const heroMidHill = document.getElementById("heroMidHill");

if (!reduceMotion && (scrollProgress || heroFarHill || heroMidHill)) {
  let ticking = false;

  const updateScrollEffects = () => {
    const scrollTop = window.scrollY || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
    }

    if (scrollTop < 900) {
      if (heroFarHill) heroFarHill.style.transform = `translateY(${(scrollTop * 0.045).toFixed(1)}px)`;
      if (heroMidHill) heroMidHill.style.transform = `translateY(${(scrollTop * 0.025).toFixed(1)}px)`;
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateScrollEffects();
}

// Live Wedding Muhurtham Countdown (3 Feb 2027, 10:00 AM IST)
const weddingDate = new Date("2027-02-03T10:00:00+05:30").getTime();

function updateCountdown() {
  const remaining = Math.max(0, weddingDate - Date.now());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };

  Object.entries(values).forEach(([unit, value]) => {
    const element = document.querySelector(`[data-${unit}]`);
    if (element) {
      const nextText = String(value).padStart(2, "0");
      if (unit === "seconds" && element.textContent !== nextText && !reduceMotion) {
        element.classList.remove("tick-pop");
        void element.offsetWidth;
        element.classList.add("tick-pop");
      }
      element.textContent = nextText;
    }
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Floating Jasmine & Marigold Petals + Interactive Akshatham Shower
const petalLayer = document.querySelector(".petals");

function spawnPetal({ burst = false } = {}) {
  if (!petalLayer || reduceMotion) return;

  const petal = document.createElement("i");
  const isMarigold = Math.random() > 0.55;
  petal.className = `petal ${isMarigold ? "marigold" : "jasmine"}${burst ? " burst" : ""}`;
  petal.style.left = `${Math.random() * 100}%`;

  if (burst) {
    const duration = 4.2 + Math.random() * 3.5;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * 0.45}s`;
    petal.style.width = `${10 + Math.random() * 6}px`;
    petal.style.height = `${14 + Math.random() * 6}px`;
    setTimeout(() => petal.remove(), (duration + 0.6) * 1000);
  } else {
    petal.style.animationDuration = `${14 + Math.random() * 12}s`;
    petal.style.animationDelay = `${-Math.random() * 20}s`;
  }

  petalLayer.appendChild(petal);
}

if (petalLayer && !reduceMotion) {
  for (let i = 0; i < 12; i += 1) {
    spawnPetal();
  }
}

function triggerAkshathamShower(count = 26) {
  if (reduceMotion) return;
  for (let i = 0; i < count; i += 1) {
    spawnPetal({ burst: true });
  }
}

const inviteBlessingBtn = document.getElementById("openInviteBlessing");

if (inviteBlessingBtn) {
  inviteBlessingBtn.addEventListener("click", () => {
    triggerAkshathamShower(32);
    const originalText = inviteBlessingBtn.textContent;
    inviteBlessingBtn.textContent = "✦ Blessings Sent! മംഗളം ഭവതു";
    setTimeout(() => {
      inviteBlessingBtn.textContent = originalText;
    }, 2600);
  });
}

// Copy Venue Address
const copyBtn = document.getElementById("copyAddressBtn");
const copyFeedback = document.getElementById("copyFeedback");
const fullAddress = "Vadhu Griham, Pookkottan Chalil, Ulliyeri, Kozhikode, Kerala";

if (copyBtn && copyFeedback) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      copyFeedback.textContent = "Address copied to clipboard!";
    } catch {
      copyFeedback.textContent = fullAddress;
    }
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3500);
  });
}

// Gallery Photo Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

if (lightbox && lightboxImg && lightboxCaption && lightboxClose) {
  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = "";
  };

  document.querySelectorAll("[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      lightboxImg.src = card.getAttribute("data-lightbox-src") || "";
      lightboxImg.alt = card.querySelector("img")?.alt || "Wedding moment";
      lightboxCaption.textContent = card.getAttribute("data-lightbox-caption") || "";
      lightbox.hidden = false;
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

// Clear any previously saved local test comments or RSVPs
try {
  localStorage.removeItem("aa_wedding_wishes");
  localStorage.removeItem("aa_wedding_rsvps");
} catch {
  // Ignore storage access errors
}

// Wedding Song Player & Mute Toggle
const weddingSong = document.getElementById("weddingSong");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = musicToggle?.querySelector(".music-label");

if (weddingSong && musicToggle && musicLabel) {
  weddingSong.volume = 0.55;
  let userMuted = false;

  const syncMusicUi = () => {
    const playing = !weddingSong.paused && !weddingSong.muted;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.classList.toggle("is-muted", userMuted);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute(
      "aria-label",
      playing ? "Mute wedding song" : userMuted ? "Unmute wedding song" : "Play wedding song"
    );
    musicLabel.textContent = playing ? "Mute" : userMuted ? "Muted" : "Play Song";
  };

  const tryPlay = async () => {
    if (userMuted) return;
    try {
      weddingSong.muted = false;
      await weddingSong.play();
    } catch {
      // Browser blocked autoplay before user interaction
    }
    syncMusicUi();
  };

  // Start automatically on first user gesture if autoplay was blocked
  const startOnGesture = () => {
    if (!userMuted && weddingSong.paused) {
      tryPlay();
    }
    window.removeEventListener("pointerdown", startOnGesture);
    window.removeEventListener("keydown", startOnGesture);
  };

  window.addEventListener("pointerdown", startOnGesture, { passive: true });
  window.addEventListener("keydown", startOnGesture, { passive: true });

  musicToggle.addEventListener("click", async (event) => {
    event.stopPropagation();
    const currentlyPlaying = !weddingSong.paused && !weddingSong.muted;

    if (currentlyPlaying) {
      userMuted = true;
      weddingSong.muted = true;
      weddingSong.pause();
    } else {
      userMuted = false;
      weddingSong.muted = false;
      try {
        await weddingSong.play();
      } catch {
        // Ignore playback error
      }
    }
    syncMusicUi();
  });

  weddingSong.addEventListener("play", syncMusicUi);
  weddingSong.addEventListener("pause", syncMusicUi);
  weddingSong.addEventListener("volumechange", syncMusicUi);
  tryPlay();
}

// Interactive Wonder Sparkles, Click/Tap Petal Bursts & 3D Card Tilt
const sparkleLayer = document.getElementById("sparkleLayer");

if (sparkleLayer && !reduceMotion) {
  const sparkleChars = ["✦", "✧", "✿", "❋"];
  const sparkleColors = ["#c59b48", "#e59a28", "#7e2921", "#fff7df"];
  let lastSparkleTime = 0;

  const spawnCursorSparkle = (x, y) => {
    const dot = document.createElement("i");
    dot.className = "sparkle-dot";
    dot.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.fontSize = `${9 + Math.random() * 7}px`;
    dot.style.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 28}px`);
    dot.style.setProperty("--dy", `${-16 - Math.random() * 24}px`);
    sparkleLayer.appendChild(dot);
    setTimeout(() => dot.remove(), 960);
  };

  const spawnWonderBurst = (x, y, count = 10, symbols = ["✦", "✿", "♡", "❋"]) => {
    for (let i = 0; i < count; i += 1) {
      const particle = document.createElement("i");
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 44;

      particle.className = "tap-burst";
      particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.fontSize = `${11 + Math.random() * 8}px`;
      particle.style.color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
      particle.style.setProperty("--bx", `${Math.cos(angle) * dist}px`);
      particle.style.setProperty("--by", `${Math.sin(angle) * dist - 14}px`);

      sparkleLayer.appendChild(particle);
      setTimeout(() => particle.remove(), 1160);
    }
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastSparkleTime < 65) return;
      lastSparkleTime = now;
      spawnCursorSparkle(event.clientX, event.clientY);
    },
    { passive: true }
  );

  document.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button, input, textarea, select")) return;
    const isHeroCouple = Boolean(event.target.closest("#heroCouple"));
    spawnWonderBurst(
      event.clientX,
      event.clientY,
      isHeroCouple ? 16 : 9,
      isHeroCouple ? ["♡", "✦", "✿", "♡"] : ["✦", "✿", "❋"]
    );
  });

  // 3D Gentle Tilt & Golden Spotlight on Cards
  document.querySelectorAll(".ceremony-card, .moment-card, .photo-arch-frame").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 6;
      const ry = (px - 0.5) * 6;

      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(800px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
