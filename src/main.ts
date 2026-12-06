import "./styles/main.css";
import { DRINKS } from "./data/siteData";
import {
  renderDrinkDetailPage,
  renderEventsPage,
  renderFooter,
  renderHeader,
  renderHomePage,
  renderLegalPage,
  renderMenuPage,
  renderReservationsPage,
  renderTheBarPage,
} from "./pages/renderers";
import { initSmoothScroll, getLenis } from "./lib/smoothScroll";
import { cleanupPageAnimations, initPageAnimations } from "./lib/animations";

const PAGE_TITLES: Record<string, string> = {
  "/": "Fusion Cocktails · Cocktail bar and lounge",
  "/menu": "Drinks menu · Fusion Cocktails",
  "/the-bar": "The bar · Fusion Cocktails",
  "/events": "Events · Fusion Cocktails",
  "/reservations": "Book a table · Fusion Cocktails",
  "/legal": "Legal · Fusion Cocktails",
};

function resolveTitle(path: string): string {
  if (path.startsWith("/menu/")) {
    const slug = path.replace("/menu/", "");
    const drink = DRINKS.find((d) => d.slug === slug);
    if (drink) return `${drink.name} · Fusion Cocktails`;
  }
  return PAGE_TITLES[path] || "Fusion Cocktails · Cocktail bar and lounge";
}

function renderRoute(
  fullUrl: string,
  pushHistory = true,
  isInitialBoot = false
): void {
  const parsed = new URL(fullUrl, window.location.origin);
  const path = parsed.pathname.replace(/\/+$/, "") || "/";
  const hash = parsed.hash;

  if (pushHistory) {
    window.history.pushState({}, "", path + hash);
  }

  cleanupPageAnimations();

  let pageHtml = "";
  if (path === "/") {
    pageHtml = renderHomePage();
  } else if (path === "/menu") {
    pageHtml = renderMenuPage();
  } else if (path.startsWith("/menu/")) {
    const slug = path.replace("/menu/", "");
    pageHtml = renderDrinkDetailPage(slug);
  } else if (path === "/the-bar") {
    pageHtml = renderTheBarPage();
  } else if (path === "/events") {
    pageHtml = renderEventsPage();
  } else if (path === "/reservations") {
    pageHtml = renderReservationsPage();
  } else if (path === "/legal") {
    pageHtml = renderLegalPage();
  } else {
    pageHtml = renderHomePage();
  }

  document.title = resolveTitle(path);

  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    ${renderHeader(path)}
    <main>${pageHtml}</main>
    ${renderFooter()}
  `;

  bindMobileDrawer();
  initSmoothScroll();
  initPageAnimations(path, isInitialBoot);

  if (hash) {
    requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) {
        getLenis()?.scrollTo(target, { offset: -88, immediate: false });
      }
    });
  } else {
    window.scrollTo(0, 0);
  }
}

function bindMobileDrawer(): void {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.classList.toggle("is-open", open);
    toggleBtn.classList.toggle("is-open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });
}

document.addEventListener("click", (e) => {
  const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
    "a[data-link]"
  );
  if (!target) return;
  const href = target.getAttribute("href");
  if (
    !href ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return;
  }

  e.preventDefault();
  const nextUrl = new URL(href, window.location.origin);

  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const nextPath = nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (currentPath === nextPath && nextUrl.hash) {
    const el = document.querySelector<HTMLElement>(nextUrl.hash);
    if (el) {
      window.history.pushState({}, "", nextPath + nextUrl.hash);
      getLenis()?.scrollTo(el, { offset: -88 });
      return;
    }
  }

  if (currentPath === nextPath && !nextUrl.hash) {
    getLenis()?.scrollTo(0);
    return;
  }

  renderRoute(href, true);
});

window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname + window.location.hash, false);
});

renderRoute(window.location.pathname + window.location.hash, false, true);
