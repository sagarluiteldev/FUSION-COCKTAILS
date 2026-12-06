import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DRINKS, SIGNATURE_DRINKS } from "../data/siteData";
import { getLenis } from "./smoothScroll";

gsap.registerPlugin(ScrollTrigger);

let activeContext: gsap.Context | null = null;

export function setThemeAccent(bg: string, deepInk = "#08484a"): void {
  document.documentElement.style.setProperty("--accent", bg);
  document.documentElement.style.setProperty("--accent-deep", deepInk);
}

export function initPageAnimations(
  path: string,
  isInitialBoot = false
): void {
  cleanupPageAnimations();

  if (path.startsWith("/menu/")) {
    const slug = path.replace("/menu/", "");
    const match = DRINKS.find((d) => d.slug === slug);
    setThemeAccent(match?.bg ?? "#8fd6d0", match?.deepInk ?? "#08484a");
  } else {
    setThemeAccent("#8fd6d0", "#08484a");
  }

  activeContext = gsap.context(() => {
    initHeroOpeningReveal(path, isInitialBoot);

    if (path === "/") {
      initHeroDrinkPour();
      initTickers();
    }

    initParallaxElements();
    initRevealAnimations();
    initFaqAccordion();
    initBookingForm();
    initFooterWordmark();
    initMenuJumpChips();
  });

  ScrollTrigger.refresh();
}

function initHeroOpeningReveal(path: string, isInitialBoot: boolean): void {
  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  if (isInitialBoot) {
    const navItems = gsap.utils.toArray<HTMLElement>(
      ".nav-logo-pill, .nav-links-pill, .mobile-menu-toggle"
    );
    if (navItems.length > 0) {
      gsap.from(navItems, {
        y: -16,
        opacity: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }
  }

  if (path === "/") {
    // Desktop hero image: slow, luxurious ease-out settle
    const leadLayer = document.querySelector<HTMLElement>(
      '.fcp-layer[data-layer-idx="0"]'
    );
    if (leadLayer) {
      gsap.fromTo(
        leadLayer,
        { scale: 1.15, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 2.15,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
    }

    // Desktop masked line-by-line slide-up reveals (matching Lagoon's masked scroll reveal)
    const desktopMaskedLines = gsap.utils.toArray<HTMLElement>(
      ".fcp-left .text-reveal-line"
    );
    if (desktopMaskedLines.length > 0) {
      gsap.fromTo(
        desktopMaskedLines,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.08,
          delay: 0.04,
          ease: "expo.out",
          clearProps: "transform",
        }
      );
    }

    const desktopActionsAndTabs = gsap.utils.toArray<HTMLElement>(
      ".fcp-actions, .fcp-index"
    );
    if (desktopActionsAndTabs.length > 0) {
      gsap.from(desktopActionsAndTabs, {
        y: 16,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        delay: 0.18,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }

    // Mobile hero image: slow ease-out settle
    const mobileImg = document.querySelector<HTMLElement>(
      ".mobile-hero-photo img"
    );
    if (mobileImg) {
      gsap.fromTo(
        mobileImg,
        { scale: 1.14, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 2.0,
          ease: "expo.out",
          clearProps: "transform,opacity",
        }
      );
    }

    // Mobile masked slide-up reveals (eyebrow + LAGOON title)
    const mobileMaskedLines = gsap.utils.toArray<HTMLElement>(
      ".mobile-hero .text-reveal-line"
    );
    if (mobileMaskedLines.length > 0) {
      gsap.fromTo(
        mobileMaskedLines,
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.06,
          ease: "expo.out",
          clearProps: "transform",
        }
      );
    }

    const mobileSecondary = gsap.utils.toArray<HTMLElement>(
      ".mobile-hero-ing-row, .mobile-hero-h1, .mobile-hero-body .hero-cta-row"
    );
    if (mobileSecondary.length > 0) {
      gsap.from(mobileSecondary, {
        y: 16,
        opacity: 0,
        duration: 0.85,
        stagger: 0.07,
        delay: 0.18,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }
    return;
  }

  // Subpage hero titles (masked slide-up) + slow ease-out on drink detail image
  const subpageDisplayHeading = document.querySelector<HTMLElement>(
    ".page-head .display-h1, .drink-detail-left .display-h1"
  );
  if (subpageDisplayHeading) {
    gsap.fromTo(
      subpageDisplayHeading,
      {
        yPercent: 100,
        clipPath: "inset(0% 0% 100% 0%)",
      },
      {
        yPercent: 0,
        clipPath: "inset(-6% 0% -14% 0%)",
        duration: 0.85,
        ease: "expo.out",
        clearProps: "transform,clipPath",
      }
    );
  }

  const subpageCopy = gsap.utils.toArray<HTMLElement>(
    ".page-head > .inner > :not(.display-h1), .drink-detail-left > :not(.display-h1)"
  );
  if (subpageCopy.length > 0) {
    gsap.from(subpageCopy, {
      y: 16,
      opacity: 0,
      duration: 0.8,
      stagger: 0.055,
      delay: 0.08,
      ease: "expo.out",
      clearProps: "transform,opacity",
    });
  }

  const detailImg = document.querySelector<HTMLElement>(
    ".drink-detail-right img"
  );
  if (detailImg) {
    gsap.fromTo(
      detailImg,
      { scale: 1.14, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 2.0,
        ease: "expo.out",
        clearProps: "transform,opacity",
      }
    );
  }
}

export function cleanupPageAnimations(): void {
  activeContext?.revert();
  activeContext = null;
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

function initHeroDrinkPour(): void {
  const wrapper = document.getElementById("heroPourWrapper");
  const sticky = document.getElementById("heroPourSticky");
  const mobileHero = document.getElementById("mobileHero");
  const counterEl = document.getElementById("heroCounter");
  const spiritEl = document.getElementById("heroSpirit");
  const bgEls = Array.from(
    document.querySelectorAll<HTMLElement>("#heroPourSticky .fcp-bg")
  );
  const layerEls = Array.from(
    document.querySelectorAll<HTMLElement>("#heroImageStage .fcp-layer")
  );
  const nameEls = Array.from(
    document.querySelectorAll<HTMLElement>("#heroNamesStack .fcp-name")
  );
  const metaEls = Array.from(
    document.querySelectorAll<HTMLElement>("#heroMetaStack .fcp-meta")
  );
  const tabBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>("#heroTabs .fcp-tab")
  );

  if (!wrapper || !sticky || !counterEl || !spiritEl) return;

  const total = SIGNATURE_DRINKS.length;
  const lastDrink = SIGNATURE_DRINKS[total - 1];
  const firstDrink = SIGNATURE_DRINKS[0];
  let currentIdx = -1;

  const applyDrinkState = (idx: number) => {
    if (idx === currentIdx) return;
    currentIdx = idx;
    const drink = SIGNATURE_DRINKS[idx];

    setThemeAccent(drink.bg, drink.deepInk);

    counterEl.textContent = `SIGNATURE ${drink.index} / 0${total}`;
    spiritEl.textContent = drink.spiritLabel.toUpperCase();

    // Left 54% pastel pour layers + right 46% photo pour layers:
    // cumulative `.on` for i <= idx gives bottom-to-top pour forward and top-to-bottom drain backward
    bgEls.forEach((el, i) => {
      el.classList.toggle("on", i <= idx);
    });

    layerEls.forEach((el, i) => {
      el.classList.toggle("on", i <= idx);
    });

    // Masked title & meta row choreography (.past above mask, .on centered, default below mask)
    nameEls.forEach((el, i) => {
      el.classList.toggle("on", i === idx);
      el.classList.toggle("past", i < idx);
    });

    metaEls.forEach((el, i) => {
      el.classList.toggle("on", i === idx);
      el.classList.toggle("past", i < idx);
    });

    // Bottom 5-drink progress tabs (.done for completed, .on for active)
    tabBtns.forEach((btn, i) => {
      btn.classList.toggle("on", i === idx);
      btn.classList.toggle("done", i < idx);
      btn.setAttribute("aria-pressed", String(i === idx));
    });
  };

  setThemeAccent(firstDrink.bg, firstDrink.deepInk);

  const prefersReducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const animateInitialLagoon = !prefersReducedMotion && window.scrollY <= 10;
  let scrollSyncReady = !animateInitialLagoon;

  if (animateInitialLagoon) {
    wrapper.classList.add("is-opening");
    gsap.delayedCall(0.03, () => {
      scrollSyncReady = true;
      if (currentIdx === -1) {
        applyDrinkState(0);
      }
    });
    gsap.delayedCall(1.1, () => {
      wrapper.classList.remove("is-opening");
    });
  } else {
    applyDrinkState(0);
  }

  const mm = gsap.matchMedia();

  // Desktop: 420vh scroll runway driving discrete 0..4 drink pour transitions
  mm.add("(min-width: 1025px)", () => {
    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const activeIdx = gsap.utils.clamp(
          0,
          total - 1,
          Math.floor(self.progress * total)
        );
        if (!scrollSyncReady && activeIdx === 0) return;
        scrollSyncReady = true;
        applyDrinkState(activeIdx);
      },
      onLeave: () => {
        applyDrinkState(total - 1);
      },
      onEnterBack: (self) => {
        const activeIdx = gsap.utils.clamp(
          0,
          total - 1,
          Math.floor(self.progress * total)
        );
        applyDrinkState(activeIdx);
      },
    });

    const handlers: Array<{ btn: HTMLButtonElement; fn: () => void }> = [];
    tabBtns.forEach((btn, i) => {
      const fn = () => {
        const targetProgress = i === 0 ? 0 : (i + 0.2) / total;
        const targetY = st.start + targetProgress * (st.end - st.start);
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(targetY, { duration: 1 });
        } else {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
      };
      btn.addEventListener("click", fn);
      handlers.push({ btn, fn });
    });

    return () => {
      wrapper.classList.remove("is-opening");
      st.kill();
      handlers.forEach(({ btn, fn }) => btn.removeEventListener("click", fn));
    };
  });

  // Mobile: transition global accent from Lagoon teal on lead card to Cherry pink past stacked strips
  mm.add("(max-width: 1024px)", () => {
    if (!mobileHero) return;
    setThemeAccent(firstDrink.bg, firstDrink.deepInk);

    const st = ScrollTrigger.create({
      trigger: mobileHero,
      start: "top top",
      end: "bottom 120px",
      onLeave: () => setThemeAccent(lastDrink.bg, lastDrink.deepInk),
      onEnterBack: () => setThemeAccent(firstDrink.bg, firstDrink.deepInk),
    });

    return () => st.kill();
  });
}

function initTickers(): void {
  const happyTrack = document.getElementById("happyHourTicker");
  if (happyTrack) {
    const tween = gsap.to(happyTrack, {
      xPercent: -33.3333,
      duration: 24,
      ease: "none",
      repeat: -1,
    });
    happyTrack.addEventListener("mouseenter", () =>
      gsap.to(tween, { timeScale: 0.35, duration: 0.4 })
    );
    happyTrack.addEventListener("mouseleave", () =>
      gsap.to(tween, { timeScale: 1, duration: 0.4 })
    );
  }

  const photoTrack = document.getElementById("photoTicker");
  if (photoTrack) {
    const tween = gsap.to(photoTrack, {
      xPercent: -50,
      duration: 32,
      ease: "none",
      repeat: -1,
    });
    photoTrack.addEventListener("mouseenter", () =>
      gsap.to(tween, { timeScale: 0.3, duration: 0.4 })
    );
    photoTrack.addEventListener("mouseleave", () =>
      gsap.to(tween, { timeScale: 1, duration: 0.4 })
    );
  }
}

function initParallaxElements(): void {
  document.querySelectorAll<HTMLElement>("[data-parallax-y]").forEach((el) => {
    const amount = Number(el.dataset.parallaxY) || 32;
    gsap.to(el, {
      y: amount,
      ease: "none",
      scrollTrigger: {
        trigger: el.closest("section") || el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  document
    .querySelectorAll<HTMLElement>("[data-parallax-scale]")
    .forEach((el) => {
      const startScale = Number(el.dataset.parallaxScale) || 1.1;
      gsap.fromTo(
        el,
        { scale: startScale, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
}

function initRevealAnimations(): void {
  gsap.utils
    .toArray<HTMLElement>(".section .display-h2, .footer-heading")
    .forEach((heading) => {
      gsap.fromTo(
        heading,
        {
          yPercent: 95,
          clipPath: "inset(0% 0% 100% 0%)",
        },
        {
          yPercent: 0,
          clipPath: "inset(-6% 0% -14% 0%)",
          duration: 0.85,
          ease: "expo.out",
          clearProps: "transform,clipPath",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            once: true,
          },
        }
      );
    });

  gsap.utils.toArray<HTMLElement>(".drink-card").forEach((card, i) => {
    gsap.from(card, {
      y: 34,
      opacity: 0,
      duration: 0.65,
      delay: (i % 5) * 0.06,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        once: true,
      },
    });
  });

  gsap.utils.toArray<HTMLElement>(".event-row").forEach((row) => {
    gsap.from(row, {
      y: 26,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: row,
        start: "top 92%",
        once: true,
      },
    });
  });

  gsap.utils.toArray<HTMLElement>(".space-card").forEach((card, i) => {
    gsap.from(card, {
      y: 44 + i * 16,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card.parentElement || card,
        start: "top 85%",
        once: true,
      },
    });
  });
}

function initFaqAccordion(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>(".faq-item"));

  items.forEach((item) => {
    const trigger = item.querySelector<HTMLButtonElement>(".faq-trigger");
    const panel = item.querySelector<HTMLElement>(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      items.forEach((other) => {
        if (other !== item && other.classList.contains("is-open")) {
          other.classList.remove("is-open");
          other
            .querySelector(".faq-trigger")
            ?.setAttribute("aria-expanded", "false");
          const otherPanel = other.querySelector<HTMLElement>(".faq-panel");
          if (otherPanel) {
            gsap.to(otherPanel, {
              height: 0,
              duration: 0.35,
              ease: "power2.inOut",
            });
          }
        }
      });

      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));

      gsap.to(panel, {
        height: isOpen ? 0 : "auto",
        duration: 0.4,
        ease: "power2.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  });
}

function initBookingForm(): void {
  const form = document.getElementById("bookingForm") as HTMLFormElement | null;
  const submitBtn = document.getElementById("bookingSubmitBtn");
  const statusEl = document.getElementById("bookingStatus");
  if (!form || !submitBtn || !statusEl) return;

  const updateCompleteness = () => {
    const ready = form.checkValidity();
    submitBtn.classList.toggle("is-incomplete", !ready);
  };

  form.addEventListener("input", updateCompleteness);
  form.addEventListener("change", updateCompleteness);
  updateCompleteness();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    statusEl.textContent =
      "Table request received. We will confirm by email within a few hours.";
    form.reset();
    updateCompleteness();
  });
}

function initFooterWordmark(): void {
  const wordmark = document.getElementById("footerWordmarkSvg");
  if (!wordmark) return;

  gsap.fromTo(
    wordmark,
    { y: 80 },
    {
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".site-footer",
        start: "top 85%",
        end: "bottom bottom",
        scrub: true,
      },
    }
  );
}

function initMenuJumpChips(): void {
  const chips = document.querySelectorAll<HTMLAnchorElement>(".spirit-chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", (e) => {
      const id = chip.dataset.scrollId;
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(target, { offset: -96 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}
