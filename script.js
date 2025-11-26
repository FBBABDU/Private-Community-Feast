// ---------------------------------------------------------------------
// NAV
// ---------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navWrapper = document.querySelector(".nav-links-wrapper");

  if (navToggle && navWrapper) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.classList.toggle("open");
      navWrapper.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navWrapper.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("open");
        navWrapper.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // -------------------------------------------------------------------
  // SCROLL PROGRESS
  // -------------------------------------------------------------------
  const progressBar = document.getElementById("scroll-progress-bar");
  const backToTop = document.getElementById("back-to-top");

  const handleScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = progress + "%";
    }

    if (backToTop) {
      if (scrollTop > window.innerHeight) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // -------------------------------------------------------------------
  // BACK TO TOP
  // -------------------------------------------------------------------
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // -------------------------------------------------------------------
  // SCROLL REVEAL (sections + images)
  // -------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  document
    .querySelectorAll(".reveal-up, .reveal-left, .reveal-right")
    .forEach((el) => revealObserver.observe(el));

  document.querySelectorAll(".reveal-img").forEach((img) => {
    revealObserver.observe(img);
  });

  // -------------------------------------------------------------------
  // HERO TILT & PARALLAX
  // -------------------------------------------------------------------
  const heroShell = document.getElementById("hero-visual");
  const heroCard = document.getElementById("hero-card");
  const floatingLogo = document.querySelector(".hero-floating-logo");

  if (heroShell && heroCard) {
    heroShell.addEventListener("mousemove", (e) => {
      const rect = heroShell.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 18;
      const rotateX = (0.5 - y) * 18;
      heroCard.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateZ(30px)`;
    });

    heroShell.addEventListener("mouseleave", () => {
      heroCard.style.transform =
        "rotateY(-10deg) rotateX(12deg) translateZ(30px)";
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!floatingLogo) return;
      const scrollY = window.scrollY || window.pageYOffset;
      const offset = Math.min(scrollY / 80, 10);
      floatingLogo.style.transform = `translateY(${-offset}px)`;
    },
    { passive: true }
  );

  // -------------------------------------------------------------------
  // FAQ ACCORDION
  // -------------------------------------------------------------------
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");
    const body = item.querySelector(".faq-body");

    if (!header || !body) return;

    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close others
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          const otherBody = other.querySelector(".faq-body");
          if (otherBody) {
            otherBody.style.maxHeight = "0";
          }
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        body.style.maxHeight = "0";
      } else {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  // -------------------------------------------------------------------
  // SECTION CALLOUTS
  // -------------------------------------------------------------------
  const callout = document.getElementById("section-callout");
  const calloutText = callout?.querySelector(".callout-text");

  const sectionMessages = {
    home: "Start with clarity, not hype.",
    about: "We started as readers, not marketers.",
    "how-it-works": "Everything is transparent. No scripts. No fake stars.",
    videos: "See real readers in motion.",
    testimony: "Listen to those who tried us first.",
    faq: "Still unsure? We would rather you ask.",
    contact: "Your story might be the next to travel through our circle.",
  };

  const sections = Array.from(document.querySelectorAll("section[id]"));

  const updateCallout = () => {
    if (!callout || !calloutText) return;

    let closestSection = null;
    let closestDistance = Infinity;

    const viewportMiddle = window.innerHeight / 2;

    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        const distance = Math.abs(rect.top + rect.height / 2 - viewportMiddle);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestSection = sec;
        }
      }
    });

    if (!closestSection) {
      callout.classList.remove("visible");
    if (!closestSection) {
      callout.classList.remove("visible");
      return;
    }

    const id = closestSection.id;
    const newMessage = sectionMessages[id];
      calloutText.textContent = newMessage;
    }

    callout.classList.add("visible");
  };

  window.addEventListener("scroll", updateCallout, { passive: true });
  updateCallout();

  // -------------------------------------------------------------------
  // FOOTER YEAR
  // -------------------------------------------------------------------
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
