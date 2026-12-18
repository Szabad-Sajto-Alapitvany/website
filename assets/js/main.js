const isEnglish = (document.documentElement.lang || "").toLowerCase().startsWith("en");
const uiText = isEnglish
  ? {
      sending: "Sending...",
      success: "Thank you, your message has been received.",
      error: "Your message could not be sent. Please try again, or email us at info@szabadsajtoalapitvany.hu.",
    }
  : {
      sending: "Küldés folyamatban...",
      success: "Köszönjük, az űrlap sikeresen elküldve.",
      error: "A beküldés most nem sikerült. Kérjük, próbálja meg újra, vagy írjon emailt az info@szabadsajtoalapitvany.hu címre.",
    };

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    navToggle?.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

const openButtons = Array.from(document.querySelectorAll("[data-modal-open]"));
let activeModal = null;
let previousFocus = null;
const focusableSelector = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function closeModal() {
  if (!activeModal) return;
  activeModal.hidden = true;
  document.body.classList.remove("modal-open");
  previousFocus?.focus();
  activeModal = null;
}

function openModal(id, trigger) {
  const modal = document.getElementById(id);
  if (!modal) return;
  previousFocus = trigger;
  activeModal = modal;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-panel")?.focus();
}

openButtons.forEach((button) => {
  button.addEventListener("click", () => openModal(button.dataset.modalOpen, button));
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.matches("[data-modal-close]") || target.classList.contains("modal")) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (!activeModal) return;
  if (event.key === "Escape") closeModal();
  if (event.key !== "Tab") return;
  const focusable = Array.from(activeModal.querySelectorAll(focusableSelector));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const searchInput = document.querySelector("[data-laureate-search]");
const yearSelect = document.querySelector("[data-laureate-year]");
const cards = Array.from(document.querySelectorAll("[data-year-card]"));
const empty = document.querySelector("[data-laureate-empty]");

function normalize(value) {
  return value
    .toLocaleLowerCase("hu-HU")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function filterCards() {
  const query = normalize(searchInput?.value ?? "");
  const year = yearSelect?.value ?? "";
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesQuery = !query || normalize(card.dataset.search ?? "").includes(query);
    const matchesYear = !year || card.dataset.year === year;
    const visible = matchesQuery && matchesYear;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (empty) empty.hidden = visibleCount !== 0;
}

searchInput?.addEventListener("input", filterCards);
yearSelect?.addEventListener("change", filterCards);

const ajaxForms = Array.from(document.querySelectorAll('form.site-form[action^="https://formspree.io/f/"]'));

function getFormStatus(form) {
  let status = form.querySelector(".form-status");
  if (!status) {
    status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    form.append(status);
  }
  return status;
}

function setFormStatus(form, message, type) {
  const status = getFormStatus(form);
  status.textContent = message;
  status.classList.remove("is-success", "is-error");
  status.classList.add(type === "success" ? "is-success" : "is-error");
}

ajaxForms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton?.textContent ?? "";
    const formData = new FormData(form);

    form.classList.add("is-submitting");
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = uiText.sending;
    }

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setFormStatus(form, form.dataset.successMessage ?? uiText.success, "success");
    } catch {
      setFormStatus(form, uiText.error, "error");
    } finally {
      form.classList.remove("is-submitting");
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });
});

// Almenük: mobilon a nyíllal nyithatók, asztali gépen egérrel / billentyűzettel
document.querySelectorAll(".sub-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".nav-item");
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    item?.classList.toggle("is-open", !isOpen);
  });
});

// Videó: a YouTube-lejátszó csak kattintásra töltődik be (addig nem megy adat a YouTube-nak).
// A YouTube a beágyazott lejátszóhoz megköveteli, hogy az oldal webcímről (http/https) fusson és
// küldjön hivatkozó címet; helyben megnyitott fájlból (file://) ez nem teljesül, ezért ott
// a videó új lapon nyílik meg a YouTube-on.
document.querySelectorAll("[data-video-id]").forEach((box) => {
  const id = box.dataset.videoId;
  const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`;
  const button = box.querySelector(".video-play");
  button?.addEventListener("click", () => {
    if (!/^https?:$/.test(window.location.protocol)) {
      window.open(watchUrl, "_blank", "noopener");
      return;
    }
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      playsinline: "1",
      origin: window.location.origin,
    });
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params}`;
    iframe.title = box.dataset.videoTitle || "Videó";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    box.replaceChildren(iframe);
  });
});

// Képnézegető: a galéria képei kattintásra nagyban nyílnak meg (lapozás nyilakkal, billentyűvel, húzással)
(() => {
  const galleries = document.querySelectorAll(".gallery");
  if (!galleries.length) return;
  const en = document.documentElement.lang === "en";
  const t = en
    ? { label: "Image viewer", close: "Close", prev: "Previous image", next: "Next image" }
    : { label: "Képnézegető", close: "Bezárás", prev: "Előző kép", next: "Következő kép" };
  const dialog = document.createElement("dialog");
  if (typeof dialog.showModal !== "function") return; // régi böngészőben a link simán megnyitja a képet
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", t.label);
  dialog.innerHTML =
    '<figure class="lightbox-figure"><img class="lightbox-img" alt="" /><figcaption class="lightbox-caption"></figcaption></figure>' +
    `<button type="button" class="lightbox-btn lightbox-close" aria-label="${t.close}">×</button>` +
    `<button type="button" class="lightbox-btn lightbox-prev" aria-label="${t.prev}">‹</button>` +
    `<button type="button" class="lightbox-btn lightbox-next" aria-label="${t.next}">›</button>`;
  document.body.append(dialog);
  const img = dialog.querySelector(".lightbox-img");
  const caption = dialog.querySelector(".lightbox-caption");
  let items = [];
  let index = 0;
  const show = (i) => {
    index = (i + items.length) % items.length;
    const link = items[index];
    img.src = link.href;
    img.alt = link.querySelector("img")?.alt || "";
    caption.textContent = `${img.alt ? img.alt + " · " : ""}${index + 1} / ${items.length}`;
  };
  galleries.forEach((gallery) => {
    const links = [...gallery.querySelectorAll("a.gallery-item")];
    links.forEach((link, i) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        items = links;
        show(i);
        dialog.showModal();
        document.body.classList.add("lightbox-open");
      });
    });
  });
  const close = () => dialog.close();
  dialog.addEventListener("close", () => document.body.classList.remove("lightbox-open"));
  dialog.querySelector(".lightbox-close").addEventListener("click", close);
  dialog.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.classList.contains("lightbox-figure")) close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  let startX = null;
  dialog.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", (event) => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
