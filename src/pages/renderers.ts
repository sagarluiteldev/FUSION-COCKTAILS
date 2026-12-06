import {
  BAR_SPACES,
  DRINKS,
  EVENTS,
  GALLERY_PHOTOS,
  HOME_FAQS,
  IMAGES,
  RESERVATION_FAQS,
  SIGNATURE_DRINKS,
  SPIRITS,
  type Drink,
  type FaqItem,
} from "../data/siteData";
import { arrowSvg, plusSvg } from "../lib/icons";

function renderDrinkCard(drink: Drink, tallerPhoto = false): string {
  return `
    <a href="/menu/${drink.slug}" class="drink-card ${tallerPhoto ? "drink-card-tall" : ""}" data-link style="background:${drink.bg}">
      <div class="drink-card-photo">
        <img src="${drink.image}" alt="${drink.name}" loading="lazy" />
      </div>
      <div class="drink-card-text">
        <div class="drink-card-top mono-label">
          <span>${drink.spiritLabel}</span>
          <span>${drink.price}</span>
        </div>
        <h3 class="display-h3">${drink.name}</h3>
        <p class="drink-card-ingredients">${drink.ingredients}</p>
      </div>
    </a>
  `;
}

function renderBookingSection(
  eyebrow: string,
  heading: string,
  photoSrc: string,
  photoAlt: string
): string {
  return `
    <section class="section section-cream reservations-section" id="reservations">
      <div class="inner booking-inner">
        <div class="booking-photo-frame">
          <div class="parallax-media" data-parallax-scale="1.08">
            <img src="${photoSrc}" alt="${photoAlt}" loading="lazy" />
          </div>
        </div>

        <div class="booking-card">
          <div class="booking-head">
            <p class="mono-label">${eyebrow}</p>
            <h2 class="display-h2">${heading}</h2>
            <p class="body-muted">Tell us when you are coming. We confirm by email within a few hours.</p>
          </div>

          <form class="booking-form" id="bookingForm" novalidate>
            <div class="field-wrap">
              <input type="text" name="name" placeholder="Your name" required />
            </div>

            <div class="field-row">
              <div class="field-wrap">
                <input type="email" name="email" placeholder="Email address" required />
              </div>
              <div class="field-wrap">
                <input type="tel" name="phone" placeholder="Phone (optional)" />
              </div>
            </div>

            <div class="field-row">
              <div class="field-wrap">
                <input type="date" name="date" required />
              </div>
              <div class="field-wrap select-wrap">
                <select name="time" required>
                  <option value="">Time</option>
                  <option>5:00pm</option>
                  <option>6:00pm</option>
                  <option>7:00pm</option>
                  <option>8:00pm</option>
                  <option>9:00pm</option>
                  <option>10:00pm</option>
                </select>
              </div>
            </div>

            <div class="field-row">
              <div class="field-wrap select-wrap">
                <select name="guests" required>
                  <option value="">Guests</option>
                  <option>1 guest</option>
                  <option>2 guests</option>
                  <option>3 guests</option>
                  <option>4 guests</option>
                  <option>5 guests</option>
                  <option>6 guests</option>
                  <option>7 – 10 guests</option>
                </select>
              </div>
              <div class="field-wrap select-wrap">
                <select name="occasion">
                  <option value="">Occasion</option>
                  <option>Drinks</option>
                  <option>Dinner and drinks</option>
                  <option>Celebration</option>
                  <option>Private event</option>
                </select>
              </div>
            </div>

            <button type="submit" class="booking-submit is-incomplete" id="bookingSubmitBtn">
              <span class="booking-submit-label">Request a table</span>
              <span class="booking-submit-circle">${arrowSvg(16, 2.25)}</span>
            </button>

            <p class="booking-note">
              Groups of more than 10? Choose Private event and we will be in touch.
            </p>
            <p class="booking-status" id="bookingStatus" role="status"></p>
          </form>
        </div>
      </div>
    </section>
  `;
}

function renderVisitSection(
  photoSrc: string,
  photoAlt: string,
  topTight = false
): string {
  return `
    <section class="section section-cream visit-section ${topTight ? "visit-tight" : ""}" id="visit">
      <div class="inner visit-inner">
        <div class="visit-text">
          <div class="stack-sm">
            <p class="mono-label">VISIT</p>
            <h2 class="display-h2">Find us</h2>
          </div>
          <p class="body-muted visit-address">
            48 Harbour Lane, Your City 10001. Two minutes from Central Station.
          </p>

          <div class="hours-list">
            <div class="hours-row">
              <span>Monday – Thursday</span>
              <span class="mono-label">5PM – 1AM</span>
            </div>
            <div class="hours-row">
              <span>Friday – Saturday</span>
              <span class="mono-label">4PM – 2AM</span>
            </div>
            <div class="hours-row">
              <span>Sunday</span>
              <span class="mono-label">4PM – 11PM</span>
            </div>
          </div>

          <div class="visit-buttons">
            <a
              href="https://maps.google.com/?q=48+Harbour+Lane"
              target="_blank"
              rel="noreferrer"
              class="btn-ink"
            >
              <span>Get directions</span>
              ${arrowSvg(16, 2.25)}
            </a>
            <a href="tel:+15550102040" class="inline-phone">+1 (555) 010 2040</a>
          </div>
        </div>

        <div class="visit-photo-frame">
          <div class="parallax-media" data-parallax-scale="1.12">
            <img src="${photoSrc}" alt="${photoAlt}" loading="lazy" />
          </div>
          <div class="open-badge">
            <span class="open-dot"></span>
            <span class="mono-label">OPEN TONIGHT FROM 5PM</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFaqSection(
  heading: string,
  faqs: FaqItem[],
  photoSrc: string,
  photoAlt: string
): string {
  return `
    <section class="section section-cream faq-section" id="faq">
      <div class="inner faq-inner">
        <div class="faq-side">
          <div class="stack-sm">
            <p class="mono-label">FAQ</p>
            <h2 class="display-h2">${heading}</h2>
          </div>
          <div class="faq-photo-frame">
            <div class="parallax-media" data-parallax-scale="1.12">
              <img src="${photoSrc}" alt="${photoAlt}" loading="lazy" />
            </div>
          </div>
        </div>

        <div class="faq-questions">
          ${faqs
            .map(
              (item) => `
            <div class="faq-item">
              <button type="button" class="faq-trigger" aria-expanded="false">
                <h3 class="faq-question">${item.question}</h3>
                <span class="faq-icon">${plusSvg(16, 2)}</span>
              </button>
              <div class="faq-panel">
                <div class="faq-panel-inner">
                  <p>${item.answer}</p>
                </div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderHeader(currentPath: string): string {
  const isActive = (path: string) => (currentPath === path ? "is-active" : "");
  return `
    <header class="site-nav" id="siteNav">
      <div class="site-nav-row">
        <a href="/" class="nav-logo-pill" data-link aria-label="Fusion Cocktails Home">
          <span class="nav-wordmark">FUSION COCKTAILS</span>
        </a>

        <nav class="nav-links-pill" aria-label="Primary">
          <a href="/menu" class="nav-link ${isActive("/menu")}" data-link>Menu</a>
          <a href="/the-bar" class="nav-link ${isActive("/the-bar")}" data-link>The Bar</a>
          <a href="/events" class="nav-link ${isActive("/events")}" data-link>Events</a>
          <a href="/#visit" class="nav-link" data-link>Visit</a>
          <a href="/reservations" class="btn-ink btn-nav" data-link>
            <span>Book a table</span>
            ${arrowSvg(16, 2.25)}
          </a>
        </nav>

        <button
          type="button"
          class="mobile-menu-toggle"
          id="mobileMenuToggle"
          aria-label="Toggle menu"
          aria-expanded="false"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>

    <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
      <div class="mobile-drawer-inner">
        <nav class="mobile-drawer-nav" aria-label="Mobile Navigation">
          <a href="/menu" data-link>Menu</a>
          <a href="/the-bar" data-link>The Bar</a>
          <a href="/events" data-link>Events</a>
          <a href="/#visit" data-link>Visit</a>
        </nav>
        <a href="/reservations" class="btn-ink mobile-drawer-cta" data-link>
          <span>Book a table</span>
          ${arrowSvg(16, 2.25)}
        </a>
        <p class="mono-label mobile-drawer-hours">
          OPEN TONIGHT FROM 5PM &middot; KITCHEN TILL 11PM
        </p>
      </div>
    </div>
  `;
}

export function renderFooter(): string {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-cta">
            <h2 class="display-h2 footer-heading">Pull up a stool tonight.</h2>
            <a href="/reservations" class="btn-tint" data-link>
              <span>Book a table</span>
              ${arrowSvg(16, 2.25)}
            </a>
          </div>

          <div class="footer-columns">
            <div class="footer-col">
              <p class="mono-label footer-col-head">VISIT</p>
              <p>48 Harbour Lane</p>
              <p>Your City 10001</p>
              <a href="mailto:hello@example.com">hello@example.com</a>
              <a href="tel:+15550102040">+1 (555) 010 2040</a>
            </div>
            <div class="footer-col">
              <p class="mono-label footer-col-head">EXPLORE</p>
              <a href="/menu" data-link>Menu</a>
              <a href="/the-bar" data-link>The Bar</a>
              <a href="/events" data-link>Events</a>
              <a href="/reservations" data-link>Reservations</a>
            </div>
            <div class="footer-col">
              <p class="mono-label footer-col-head">FOLLOW</p>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
              <a href="https://maps.google.com/?q=48+Harbour+Lane" target="_blank" rel="noreferrer">Google Maps</a>
            </div>
          </div>
        </div>

        <a href="/" class="footer-wordmark-link" data-link aria-label="Back to top">
          <svg
            class="footer-wordmark-svg"
            id="footerWordmarkSvg"
            viewBox="0 0 114.08 15"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="57.04"
              y="13.5"
              text-anchor="middle"
              class="footer-wordmark-text"
            >
              FUSION COCKTAILS
            </text>
          </svg>
        </a>

        <div class="footer-bottom">
          <p class="footer-responsible">
            Please drink responsibly. Our drinks are for guests of legal drinking age.
          </p>
          <div class="footer-bottom-links mono-label">
            <span>&copy; 2026 FUSION COCKTAILS</span>
            <a href="/legal" data-link>LEGAL</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function renderHomePage(): string {
  const homeEvents = EVENTS.filter((ev) => ev.featuredOnHome);
  const firstDrink = SIGNATURE_DRINKS[0];

  return `
    <!-- 1. HERO: DESKTOP SCROLL-PINNED DRINK POUR + MOBILE STACK -->
    <header class="hero-pour-wrapper fcp" id="heroPourWrapper">
      <div class="hero-pour-sticky fcp-stage" id="heroPourSticky">
        <!-- A. 5 Left Background Color Pour Layers -->
        ${SIGNATURE_DRINKS.map(
          (drink, idx) => `
          <div
            class="fcp-bg ${idx === 0 ? "on" : ""}"
            data-bg-idx="${idx}"
            style="background-color:${drink.bg}"
          ></div>
        `
        ).join("")}

        <!-- B. Right 46% Cocktail Photo Column with Pour Clip Layers -->
        <div class="fcp-photo" id="heroImageStage">
          ${SIGNATURE_DRINKS.map(
            (drink, idx) => `
            <div class="fcp-layer ${idx === 0 ? "on" : ""}" data-layer-idx="${idx}">
              <img src="${drink.image}" alt="${drink.name}" loading="eager" decoding="async" />
            </div>
          `
          ).join("")}
        </div>

        <!-- C. Left 54% Foreground Content Column -->
        <div class="fcp-left">
          <div class="fcp-top">
            <h1 class="fcp-h1">
              <span class="text-reveal-mask">
                <span class="text-reveal-line">Fusion cocktails, small plates and</span>
              </span>
              <span class="text-reveal-mask">
                <span class="text-reveal-line">late nights in the heart of town.</span>
              </span>
            </h1>
            <div class="fcp-actions">
              <a href="/reservations" class="btn-ink fcp-cta" data-link>
                <span>Book a table</span>
                ${arrowSvg(16, 2.25)}
              </a>
              <a href="/menu" class="fcp-tl" data-link>See the full menu</a>
            </div>
          </div>

          <div class="fcp-bottom">
            <div class="text-reveal-mask">
              <div class="fcp-eye mono-label text-reveal-line">
                <span class="fcp-dot" id="heroAccentDot"></span>
                <span class="fcp-counter" id="heroCounter">SIGNATURE 01 / 0${SIGNATURE_DRINKS.length}</span>
                <span class="fcp-spirit" id="heroSpirit">${firstDrink.spiritLabel.toUpperCase()}</span>
              </div>
            </div>

            <div class="fcp-names" id="heroNamesStack" aria-live="polite">
              ${SIGNATURE_DRINKS.map(
                (drink, idx) => `
                <div class="fcp-name" data-name-idx="${idx}">
                  ${drink.name}
                </div>
              `
              ).join("")}
            </div>

            <div class="fcp-metas" id="heroMetaStack">
              ${SIGNATURE_DRINKS.map(
                (drink, idx) => `
                <div class="fcp-meta" data-meta-idx="${idx}">
                  <span>${drink.ingredients}</span>
                  <span class="fcp-price">${drink.price}</span>
                  <a href="/menu/${drink.slug}" class="fcp-more" data-link>View drink</a>
                </div>
              `
              ).join("")}
            </div>

            <div class="fcp-index" id="heroTabs" role="group" aria-label="Signature drinks">
              ${SIGNATURE_DRINKS.map(
                (drink, idx) => `
                <button
                  type="button"
                  class="fcp-tab"
                  data-tab-index="${idx}"
                  aria-pressed="${idx === 0}"
                >
                  <i></i>
                  <span>${drink.name}</span>
                </button>
              `
              ).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- MOBILE HERO (<= 1024px) -->
      <div class="mobile-hero" id="mobileHero">
        <div class="mobile-hero-lead-card" style="background:${firstDrink.bg}">
          <div class="mobile-hero-photo">
            <img src="${firstDrink.image}" alt="${firstDrink.name}" />
          </div>
          <div class="mobile-hero-body">
            <div class="mobile-hero-signature">
              <div class="text-reveal-mask">
                <div class="hero-eyebrow mono-label text-reveal-line">
                  <span class="hero-dot" style="background:${firstDrink.deepInk}"></span>
                  <span>SIGNATURE 01 / 05</span>
                  <span>${firstDrink.spiritLabel.toUpperCase()}</span>
                </div>
              </div>
              <div class="text-reveal-mask">
                <a href="/menu/${firstDrink.slug}" class="display-h1 mobile-hero-drink-title text-reveal-line" data-link>${firstDrink.name}</a>
              </div>
              <div class="mobile-hero-ing-row">
                <span>${firstDrink.ingredients}</span>
                <span class="hero-price-pill mono-label">${firstDrink.price}</span>
              </div>
            </div>

            <h1 class="mobile-hero-h1">
              Fusion cocktails, small plates and late nights in the heart of town.
            </h1>

            <div class="hero-cta-row">
              <a href="/reservations" class="btn-ink" data-link>
                <span>Book a table</span>
                ${arrowSvg(16, 2.25)}
              </a>
              <a href="/menu" class="hero-menu-link" data-link>See the full menu</a>
            </div>
          </div>
        </div>

        <div class="mobile-hero-strips">
          ${SIGNATURE_DRINKS.slice(1)
            .map(
              (drink) => `
            <a href="/menu/${drink.slug}" class="mobile-drink-strip" data-link style="background:${drink.bg}">
              <div class="mobile-strip-thumb">
                <img src="${drink.image}" alt="${drink.name}" loading="lazy" />
              </div>
              <div class="mobile-strip-info">
                <p class="mono-label">${drink.index} &nbsp; ${drink.spiritLabel.toUpperCase()}</p>
                <div class="display-h3 mobile-strip-name">${drink.name}</div>
                <p class="mobile-strip-ing">${drink.ingredients}</p>
                <span class="hero-price-pill mono-label">${drink.price}</span>
              </div>
            </a>
          `
            )
            .join("")}
        </div>
      </div>
    </header>

    <!-- 2. SIGNATURE DRINKS -->
    <section class="section section-cream signatures-section">
      <div class="inner stack-xl">
        <div class="section-head">
          <div class="section-title-group">
            <p class="mono-label">SIGNATURE DRINKS</p>
            <h2 class="display-h2">Five drinks we are known for</h2>
          </div>
          <p class="body-muted section-head-copy">
            Every signature has its own colour. Order it by name at the bar.
          </p>
        </div>

        <div class="signature-cards-grid" id="signatureCardsGrid">
          ${SIGNATURE_DRINKS.map((drink) => renderDrinkCard(drink, false)).join("")}
        </div>

        <div>
          <a href="/menu" class="btn-outline" data-link>
            <span>See the full menu</span>
            ${arrowSvg(16, 2.25)}
          </a>
        </div>
      </div>
    </section>

    <!-- 3. HAPPY HOUR TICKER -->
    <section class="happy-hour-band">
      <div class="ticker-viewport">
        <div class="ticker-track" id="happyHourTicker">
          ${Array.from({ length: 3 })
            .map(
              () => `
            <div class="ticker-group">
              <span class="display-h1">Happy hour</span>
              <span class="ticker-glass tilt-left"><img src="${IMAGES.sunrise}" alt="" /></span>
              <span class="display-h1">Mon – Thu</span>
              <span class="ticker-glass tilt-right"><img src="${IMAGES.verde}" alt="" /></span>
              <span class="display-h1">5 – 7pm</span>
              <span class="ticker-glass tilt-left"><img src="${IMAGES.bramble}" alt="" /></span>
              <span class="display-h1">Half-price signatures</span>
              <span class="ticker-glass tilt-right"><img src="${IMAGES.lagoon}" alt="" /></span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="inner happy-hour-details">
        <p class="happy-hour-lead">
          Every signature at half price, at the bar and in the lounge.
        </p>
        <a href="/reservations" class="btn-ink" data-link>
          <span>Book a table</span>
          ${arrowSvg(16, 2.25)}
        </a>
      </div>
    </section>

    <!-- 4. PICK YOUR SPIRIT -->
    <section class="section section-cream spirits-section">
      <div class="inner stack-xl">
        <div class="section-head">
          <div class="section-title-group">
            <p class="mono-label">THE MENU</p>
            <h2 class="display-h2">Pick your spirit</h2>
          </div>
          <p class="body-muted section-head-copy">
            Six bases, one long menu. Choose a spirit and jump straight to it.
          </p>
        </div>

        <div class="spirit-rows">
          ${SPIRITS.map(
            (spirit) => `
            <a href="/menu#${spirit.id}" class="spirit-row" data-link style="--spirit-hover:${spirit.hoverBg}">
              <span class="mono-label spirit-num">${spirit.index}</span>
              <h3 class="display-spirit">${spirit.name}</h3>
              <span class="spirit-note">${spirit.note}</span>
              <div class="spirit-photo">
                <img src="${spirit.image}" alt="${spirit.name}" loading="lazy" />
              </div>
              <span class="spirit-arrow">${arrowSvg(20, 2)}</span>
            </a>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 5. THE BAR (DARK) -->
    <section class="section section-dark bar-section">
      <div class="inner bar-inner">
        <div class="bar-photos">
          <div class="bar-bartender-frame" data-parallax-y="-28">
            <img src="${IMAGES.bartender}" alt="Bartender in a white jacket carrying martinis on a tray" loading="lazy" />
          </div>
          <div class="bar-guest-frame" data-parallax-y="44">
            <img src="${IMAGES.guest}" alt="Guest in a pink suit holding a cocktail glass" loading="lazy" />
          </div>
        </div>

        <div class="bar-text">
          <p class="mono-label">THE BAR</p>
          <h2 class="display-h2">A room built for long nights</h2>
          <p class="body-on-dark-muted bar-desc">
            A horseshoe bar, low lounge seating and a terrace that stays open till late.
          </p>

          <div class="bar-facts">
            <div class="bar-fact">
              <h3 class="display-h3 bar-stat-val">2am</h3>
              <span class="mono-label bar-stat-label">LAST ORDERS FRI – SAT</span>
            </div>
            <div class="bar-fact">
              <h3 class="display-h3 bar-stat-val">60</h3>
              <span class="mono-label bar-stat-label">SEATS INSIDE</span>
            </div>
            <div class="bar-fact">
              <h3 class="display-h3 bar-stat-val">11pm</h3>
              <span class="mono-label bar-stat-label">KITCHEN CLOSES</span>
            </div>
          </div>

          <div>
            <a href="/the-bar" class="btn-light" data-link>
              <span>About the bar</span>
              ${arrowSvg(16, 2.25)}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. EVENTS -->
    <section class="section section-cream events-section">
      <div class="inner stack-xl">
        <div class="section-head">
          <div class="section-title-group">
            <p class="mono-label">WHAT’S ON</p>
            <h2 class="display-h2">This month at the bar</h2>
          </div>
          <p class="body-muted section-head-copy">
            DJs, tastings and live sets. Most nights are free to walk in.
          </p>
        </div>

        <div class="event-rows">
          ${homeEvents
            .map(
              (ev) => `
            <a href="/events" class="event-row" data-link>
              <div class="event-when">
                <span class="mono-label">${ev.date}</span>
                <span class="event-time">${ev.time}</span>
              </div>
              <div class="event-text">
                <h3 class="display-h3">${ev.title}</h3>
                <p class="body-muted">${ev.description}</p>
              </div>
              <div class="event-tag-cell">
                <span class="tag-pill mono-label">${ev.tag}</span>
              </div>
              <div class="event-photo">
                <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
              </div>
            </a>
          `
            )
            .join("")}
        </div>

        <div>
          <a href="/events" class="btn-outline" data-link>
            <span>All events</span>
            ${arrowSvg(16, 2.25)}
          </a>
        </div>
      </div>
    </section>

    <!-- 7. INSTAGRAM GALLERY TICKER -->
    <section class="section section-surface gallery-section">
      <div class="inner gallery-head">
        <div class="section-title-group">
          <p class="mono-label">INSTAGRAM</p>
          <h2 class="display-h2">Seen at the bar</h2>
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          class="insta-handle"
        >
          @fusioncocktails
        </a>
      </div>

      <div class="photo-ticker-viewport">
        <div class="photo-ticker-track" id="photoTicker">
          ${[...GALLERY_PHOTOS, ...GALLERY_PHOTOS]
            .map(
              (photo, idx) => `
            <div class="photo-ticker-card ${idx % 2 === 0 ? "card-tilt-a" : "card-tilt-b"}">
              <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- 8. BOOK A TABLE -->
    ${renderBookingSection("RESERVATIONS", "Book a table", IMAGES.clink, "Two pink cocktails clinking over a pool")}

    <!-- 9. VISIT -->
    ${renderVisitSection(IMAGES.table, "Colourful cocktails on a striped tablecloth", true)}

    <!-- 10. FAQ -->
    ${renderFaqSection("Good to know", HOME_FAQS, IMAGES.floating, "Eight cocktails floating in mid-air")}
  `;
}

export function renderMenuPage(): string {
  return `
    <header class="page-head">
      <div class="inner page-head-inner">
        <div class="page-head-title">
          <p class="mono-label">THE MENU</p>
          <h1 class="display-h1">Drinks menu</h1>
        </div>
        <p class="page-head-copy">
          Every drink, sorted by spirit. Ask the bar for anything zero-proof.
        </p>
      </div>
    </header>

    <nav class="spirit-filter-bar" aria-label="Jump to spirit">
      <div class="inner spirit-chips">
        <span class="mono-label chip-prefix">JUMP TO</span>
        ${SPIRITS.map(
          (s) =>
            `<a href="/menu#${s.id}" class="spirit-chip" data-scroll-id="${s.id}">${s.name}</a>`
        ).join("")}
      </div>
    </nav>

    ${SPIRITS.map((spirit, idx) => {
      const drinks = DRINKS.filter((d) => d.spiritId === spirit.id);
      return `
        <section class="section section-cream menu-category-section ${idx === 0 ? "is-first" : ""}" id="${spirit.id}">
          <div class="inner stack-md">
            <div class="menu-cat-head">
              <h2 class="display-spirit">${spirit.name}</h2>
              <p class="body-muted">${spirit.note}</p>
            </div>
            <div class="menu-drinks-grid">
              ${drinks.map((drink) => renderDrinkCard(drink, false)).join("")}
            </div>
          </div>
        </section>
      `;
    }).join("")}

    <div class="section-cream menu-allergy-note">
      <div class="inner">
        <p class="body-muted">Prices include tax. Tell your server about any allergies before you order.</p>
      </div>
    </div>

    <section class="accent-split-banner">
      <div class="inner accent-split-inner">
        <div class="accent-split-text">
          <p class="mono-label">HAPPY HOUR</p>
          <h2 class="display-h2">Half-price signatures, 5 – 7pm</h2>
          <p class="body-muted">Monday to Thursday, at the bar and in the lounge.</p>
          <div>
            <a href="/reservations" class="btn-ink" data-link>
              <span>Book a table</span>
              ${arrowSvg(16, 2.25)}
            </a>
          </div>
        </div>
        <div class="accent-split-photo">
          <div class="parallax-media" data-parallax-scale="1.12">
            <img src="${IMAGES.sunrise}" alt="Tall orange and red cocktail with a cherry" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderDrinkDetailPage(slug: string): string {
  const drink = DRINKS.find((d) => d.slug === slug) || DRINKS[0];
  const others = SIGNATURE_DRINKS.filter((d) => d.slug !== drink.slug).slice(
    0,
    4
  );

  return `
    <!-- 1. DRINK HERO (EXACT 54/46 SPLIT, 880PX DESKTOP) -->
    <header class="drink-detail-hero">
      <div class="drink-detail-left" style="background:${drink.bg}">
        <div class="drink-breadcrumb mono-label">
          <a href="/menu" data-link>MENU</a>
          <span class="breadcrumb-sep">/</span>
          <span>${drink.spiritLabel.toUpperCase()}</span>
        </div>

        <h1 class="display-h1">${drink.name}</h1>

        <p class="drink-detail-ingredients">${drink.ingredients}</p>

        <div class="drink-detail-facts">
          <span class="fact-pill mono-label">${drink.price}</span>
          <span class="fact-pill mono-label">${drink.glass}</span>
        </div>

        <div class="drink-detail-buttons">
          <a href="/reservations" class="btn-ink" data-link>
            <span>Book a table</span>
            ${arrowSvg(16, 2.25)}
          </a>
          <a href="/menu" class="back-to-menu-link" data-link>Back to the menu</a>
        </div>
      </div>

      <div class="drink-detail-right">
        <img src="${drink.image}" alt="${drink.name}" />
      </div>
    </header>

    <!-- 2. ABOUT THIS DRINK -->
    <section class="section section-cream drink-about-section">
      <div class="inner drink-about-inner">
        <div class="drink-about-label">
          <h2 class="display-h2">About this drink</h2>
        </div>

        <div class="drink-about-body">
          <p class="drink-about-lead">${drink.aboutLead}</p>
          <p class="drink-about-copy">${drink.aboutBody}</p>
          <p class="body-muted">${drink.aboutNote}</p>
        </div>
      </div>
    </section>

    <!-- 3. MORE DRINKS -->
    <section class="section section-cream drink-more-section">
      <div class="inner stack-xl">
        <div class="section-head">
          <div class="section-title-group">
            <p class="mono-label">MORE DRINKS</p>
            <h2 class="display-h2">Try another</h2>
          </div>
          <p class="body-muted section-head-copy">A few more from the menu.</p>
        </div>

        <div class="menu-drinks-grid">
          ${others.map((item) => renderDrinkCard(item, true)).join("")}
        </div>

        <div>
          <a href="/menu" class="btn-outline" data-link>
            <span>See the full menu</span>
            ${arrowSvg(16, 2.25)}
          </a>
        </div>
      </div>
    </section>
  `;
}

export function renderTheBarPage(): string {
  return `
    <header class="page-head">
      <div class="inner page-head-inner">
        <div class="page-head-title">
          <p class="mono-label">THE BAR</p>
          <h1 class="display-h1">A room built for long nights</h1>
        </div>
        <p class="page-head-copy">
          Cocktails, small plates and music, seven nights a week.
        </p>
      </div>
    </header>

    <section class="bar-triptych">
      <div class="triptych-card">
        <div class="parallax-media" data-parallax-scale="1.07">
          <img src="${IMAGES.bartender}" alt="Bartender carrying a tray of martinis" />
        </div>
      </div>
      <div class="triptych-card is-offset" data-parallax-y="48">
        <div class="parallax-media" data-parallax-scale="1.07">
          <img src="${IMAGES.floating}" alt="Cocktails floating in mid-air" />
        </div>
      </div>
      <div class="triptych-card">
        <div class="parallax-media" data-parallax-scale="1.07">
          <img src="${IMAGES.riptide}" alt="Blue cocktail by the pool" />
        </div>
      </div>
    </section>

    <section class="section section-cream story-section">
      <div class="inner story-inner">
        <p class="mono-label story-eyebrow">OUR STORY</p>
        <div class="story-text">
          <p class="story-lead">
            We mix flavours from everywhere we have travelled, in a room that feels like a night out with friends.
          </p>
          <p class="body-muted story-body">
            Every drink on the menu starts with fresh juice, house syrups and one idea borrowed from somewhere else: a spice market, a beach bar, a grandmother’s kitchen.
          </p>
        </div>
      </div>
    </section>

    <section class="section section-cream spaces-section">
      <div class="inner stack-xl">
        <div class="section-head">
          <div class="section-title-group">
            <p class="mono-label">THE SPACES</p>
            <h2 class="display-h2">Three places to sit</h2>
          </div>
          <p class="body-muted section-head-copy">
            Pick your corner when you book, or tell us at the door.
          </p>
        </div>

        <div class="spaces-grid">
          ${BAR_SPACES.map(
            (space) => `
            <article class="space-card" style="background:${space.bg}">
              <div class="space-card-photo">
                <img src="${space.image}" alt="${space.alt}" loading="lazy" />
              </div>
              <div class="space-card-text">
                <h3 class="display-h3">${space.title}</h3>
                <p class="drink-card-ingredients">${space.description}</p>
              </div>
            </article>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <section class="accent-split-banner">
      <div class="inner accent-split-inner">
        <div class="accent-split-text">
          <p class="mono-label">PRIVATE EVENTS</p>
          <h2 class="display-h2">Make the room yours</h2>
          <p class="body-muted">
            Birthdays, launches and team nights for up to 60 guests, with a menu built around you.
          </p>
          <div>
            <a href="/reservations" class="btn-ink" data-link>
              <span>Plan an event</span>
              ${arrowSvg(16, 2.25)}
            </a>
          </div>
        </div>
        <div class="accent-split-photo">
          <div class="parallax-media" data-parallax-scale="1.12">
            <img src="${IMAGES.clink}" alt="Two pink cocktails clinking over a pool" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderEventsPage(): string {
  return `
    <header class="page-head">
      <div class="inner page-head-inner">
        <div class="page-head-title">
          <p class="mono-label">WHAT’S ON</p>
          <h1 class="display-h1">Events</h1>
        </div>
        <p class="page-head-copy">
          DJs, tastings, classes and live sets. Most nights are free to walk in.
        </p>
      </div>
    </header>

    <section class="section section-cream events-page-list">
      <div class="inner stack-xl">
        <div class="event-rows">
          ${EVENTS.map(
            (ev) => `
            <article class="event-row">
              <div class="event-when">
                <span class="mono-label">${ev.date}</span>
                <span class="event-time">${ev.time}</span>
              </div>
              <div class="event-text">
                <h3 class="display-h3">${ev.title}</h3>
                <p class="body-muted">${ev.description}</p>
              </div>
              <div class="event-tag-cell">
                <span class="tag-pill mono-label">${ev.tag}</span>
              </div>
              <div class="event-photo">
                <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
              </div>
            </article>
          `
          ).join("")}
        </div>

        <p class="body-muted">
          Dates and times can change. Follow us on Instagram for last-minute news.
        </p>
      </div>
    </section>

    <section class="accent-split-banner">
      <div class="inner accent-split-inner">
        <div class="accent-split-text">
          <p class="mono-label">PRIVATE EVENTS</p>
          <h2 class="display-h2">Host your night here</h2>
          <p class="body-muted">
            The lounge seats 60 and the terrace 40. Tell us about your event and we will reply within a day.
          </p>
          <div>
            <a href="/reservations" class="btn-ink" data-link>
              <span>Send an enquiry</span>
              ${arrowSvg(16, 2.25)}
            </a>
          </div>
        </div>
        <div class="accent-split-photo">
          <div class="parallax-media" data-parallax-scale="1.12">
            <img src="${IMAGES.guest}" alt="Guest in a pink suit holding a cocktail" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderReservationsPage(): string {
  return `
    <header class="page-head">
      <div class="inner page-head-inner">
        <div class="page-head-title">
          <p class="mono-label">RESERVATIONS</p>
          <h1 class="display-h1">Book a table</h1>
        </div>
        <p class="page-head-copy">
          We hold tables for 15 minutes. Walk-ins are always welcome at the bar.
        </p>
      </div>
    </header>

    ${renderBookingSection("REQUEST A TABLE", "Your details", IMAGES.garden, "Strawberry and cucumber cocktail in the sun")}

    ${renderVisitSection(IMAGES.bartender, "Bartender carrying a tray of martinis", true)}

    ${renderFaqSection("Booking questions", RESERVATION_FAQS, IMAGES.riptide, "Blue cocktail with a shark float by the pool")}
  `;
}

export function renderLegalPage(): string {
  return `
    <header class="page-head">
      <div class="inner page-head-inner">
        <div class="page-head-title">
          <p class="mono-label">POLICIES</p>
          <h1 class="display-h1">Legal</h1>
        </div>
        <p class="page-head-copy">
          Responsible service, privacy and booking terms for Fusion Cocktails.
        </p>
      </div>
    </header>

    <section class="section section-cream">
      <div class="inner stack-md" style="max-width:780px;margin-left:0;">
        <h3 class="display-h3">Responsible Drinking</h3>
        <p class="body-muted">
          Guests must be of legal drinking age to purchase or consume alcoholic beverages. Valid government-issued identification may be requested at the door or bar.
        </p>
        <h3 class="display-h3">Reservations &amp; Privacy</h3>
        <p class="body-muted">
          Contact details submitted through our booking form are used strictly to confirm and manage your reservation at 48 Harbour Lane.
        </p>
      </div>
    </section>
  `;
}
