"use strict";

function initMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  if (!button || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Открыть меню");
  };

  button.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("is-open");
    
    menu.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

function initDropdown() {
  const dropdown = document.querySelector("[data-dropdown]");
  const toggleBtn = document.querySelector("[data-dropdown-toggle]");
  if (!dropdown || !toggleBtn) return;

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function initTabs() {
  document.querySelectorAll("[data-tabs]").forEach((tabsBlock) => {
    const tabs = tabsBlock.querySelectorAll("[data-tab]");
    const panels = tabsBlock.querySelectorAll("[data-panel]");
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;

        tabs.forEach((item) => {
          const isActive = item === tab;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
        });

        panels.forEach((panel) => {
          const isActive = panel.dataset.panel === target;
          panel.hidden = !isActive;
          panel.classList.toggle("is-active", isActive);
        });
      });
    });
  });
}

function initAccordion() {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const buttons = accordion.querySelectorAll("[data-accordion-button]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const content = item.querySelector("[data-accordion-content]");
        const willOpen = button.getAttribute("aria-expanded") !== "true";

        buttons.forEach((otherButton) => {
          const otherItem = otherButton.closest(".accordion-item");
          const otherContent = otherItem.querySelector("[data-accordion-content]");

          otherButton.setAttribute("aria-expanded", "false");
          otherItem.classList.remove("is-open");
          if (otherContent) otherContent.hidden = true;
        });

        if (willOpen) {
          button.setAttribute("aria-expanded", "true");
          item.classList.add("is-open");
          content.hidden = false;
        }
      });
    });
  });
}

function initSlider() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = slider.querySelectorAll("[data-slide]");
    const prevButton = slider.querySelector("[data-slider-prev]");
    const nextButton = slider.querySelector("[data-slider-next]");
    const dots = slider.querySelectorAll("[data-slider-dots] .dot");
    if (!slides.length || !prevButton || !nextButton) return;

    let currentIndex = 0;

    const showSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;

      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === currentIndex;
        slide.hidden = !isActive;
        slide.classList.toggle("is-active", isActive);
      });

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === currentIndex);
      });
    };

    prevButton.addEventListener("click", () => showSlide(currentIndex - 1));
    nextButton.addEventListener("click", () => showSlide(currentIndex + 1));

    dots.forEach((dot, dotIndex) => {
      dot.addEventListener("click", () => showSlide(dotIndex));
    });

    showSlide(currentIndex);
  });
}

function initForm() {
  const form = document.querySelector("[data-form]");
  const message = document.querySelector("[data-form-message]");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name ? form.elements.name.value.trim() : "";
    const email = form.elements.email ? form.elements.email.value.trim() : "";
    const hasAgreement = form.elements.agreement
      ? form.elements.agreement.checked
      : true;

    const isEmailValid = email.includes("@") && email.includes(".");

    message.classList.remove("is-error", "is-success");

    if (!name || !email || !hasAgreement) {
      message.textContent = "Заполните поля и подтвердите согласие.";
      message.classList.add("is-error");
      return;
    }

    if (!isEmailValid) {
      message.textContent = "Проверьте формат email.";
      message.classList.add("is-error");
      return;
    }

    message.textContent = `${name}, форма заполнена успешно. Отправка на сервер не выполнялась.`;
    message.classList.add("is-success");
    form.reset();
  });
}

function initModal() {
  const modal = document.querySelector("[data-modal]");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  if (!modal) return;

  let lastFocusedElement = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      lastFocusedElement = button;
      modal.showModal();
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });

  modal.addEventListener("close", () => {
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  });
}

function initCookies() {
  const banner = document.querySelector("[data-cookie]");
  const accept = document.querySelector("[data-cookie-accept]");
  if (!banner || !accept) return;

  const STORAGE_KEY = "positivus-cookies-accepted";

  try {
    if (localStorage.getItem(STORAGE_KEY) !== "1") {
      banner.hidden = false;
    }
  } catch (error) {
    banner.hidden = false;
  }

  accept.addEventListener("click", () => {
    banner.hidden = true;
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch (error) {}
  });
}

function initDiagnostics() {
  const preparedComponents = document.querySelectorAll("[data-js]");
  const status = document.querySelector("[data-js-status]");

  console.log(`Подготовлено компонентов: ${preparedComponents.length}`);

  if (status) {
    status.textContent = `JavaScript подключен, найдено компонентов: ${preparedComponents.length}`;
    status.classList.add("status--ready");
  }
}

initMenu();
initDropdown();
initTabs();
initAccordion();
initSlider();
initForm();
initModal();
initCookies();
initDiagnostics();