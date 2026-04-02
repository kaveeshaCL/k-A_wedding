const reveals = document.querySelectorAll(".reveal");
const cover = document.querySelector(".card-cover");
const openCardButton = document.querySelector("#openCard");
const siteContent = document.querySelector(".site-content");
const hero = document.querySelector(".hero");
const floatingElements = document.querySelectorAll(".float-card");
const music = document.querySelector("#bgMusic");
const musicToggle = document.querySelector("#musicToggle");
const musicNote = document.querySelector("#musicNote");
const countdownValues = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
  seconds: document.querySelector('[data-unit="seconds"]'),
};
const weddingDate = new Date("2026-12-20T18:00:00+05:30");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px",
  }
);

reveals.forEach((item) => observer.observe(item));

const openInvitation = () => {
  if (!cover || !openCardButton || !siteContent) {
    return;
  }

  openCardButton.classList.add("is-opening");
  openCardButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("cover-open");

  window.setTimeout(() => {
    cover.classList.add("is-open");
    siteContent.classList.add("is-visible");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 650);
};

if (openCardButton) {
  openCardButton.addEventListener("click", openInvitation);
}

const updateCountdown = () => {
  const distance = weddingDate.getTime() - Date.now();

  if (distance <= 0) {
    Object.values(countdownValues).forEach((node) => {
      if (node) {
        node.textContent = "00";
      }
    });
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  if (countdownValues.days) countdownValues.days.textContent = String(days).padStart(2, "0");
  if (countdownValues.hours) countdownValues.hours.textContent = String(hours).padStart(2, "0");
  if (countdownValues.minutes) countdownValues.minutes.textContent = String(minutes).padStart(2, "0");
  if (countdownValues.seconds) countdownValues.seconds.textContent = String(seconds).padStart(2, "0");
};

const syncMusicButton = (isPlaying) => {
  if (!musicToggle) {
    return;
  }

  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.textContent = isPlaying ? "Pause Music" : "Play Music";
};

const toggleMusic = async () => {
  if (!music || !musicToggle) {
    return;
  }

  if (!music.querySelector("source")?.getAttribute("src")) {
    if (musicNote) {
      musicNote.textContent = "Add assets/wedding-music.mp3 to enable music.";
    }
    return;
  }

  try {
    if (music.paused) {
      await music.play();
      syncMusicButton(true);
      if (musicNote) {
        musicNote.textContent = "Music is playing.";
      }
    } else {
      music.pause();
      syncMusicButton(false);
      if (musicNote) {
        musicNote.textContent = "Music paused.";
      }
    }
  } catch (error) {
    if (musicNote) {
      musicNote.textContent = "Add a valid audio file at assets/wedding-music.mp3.";
    }
    syncMusicButton(false);
  }
};

if (musicToggle) {
  musicToggle.addEventListener("click", toggleMusic);
}

const animateScene = () => {
  const scrollY = window.scrollY;

  if (hero) {
    const heroOffset = Math.min(scrollY * 0.08, 28);
    hero.style.transform = `translateY(${heroOffset}px)`;
  }

  floatingElements.forEach((card, index) => {
    const direction = index % 2 === 0 ? 1 : -1;
    const amount = Math.sin((scrollY + index * 120) / 240) * 6 * direction;
    card.style.transform = `translateY(${amount}px)`;
  });
};

updateCountdown();
animateScene();
window.addEventListener("scroll", animateScene, { passive: true });
window.setInterval(updateCountdown, 1000);

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
