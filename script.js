// Ano automático no rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Menu mobile
const navToggle = document.querySelector(".nav__toggle");
const nav = document.querySelector(".nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });

  // Fecha o menu ao clicar em um link
  nav.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
      nav.classList.remove("nav--open");
    }
  });
}

// Scroll suave para botões com data-scroll-to
document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-scroll-to");
    if (!target) return;
    const el = document.querySelector(target);
    if (!el) return;

    const headerOffset = 72;
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq__question");
  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    // fecha todos
    faqItems.forEach((it) => it.classList.remove("is-open"));

    // abre o clicado se não estava aberto
    if (!isOpen) {
      item.classList.add("is-open");
    }

  });
 
});
// --- POPUP BLOQUEIA A TELA AO ENTRAR NO SITE ---
const popup = document.getElementById("popup");
const popupBtn = document.getElementById("popupBtn");

// trava a rolagem
document.body.style.overflow = "hidden";

// libera ao clicar
popupBtn.addEventListener("click", () => {
  popup.style.display = "none";
  document.body.style.overflow = "auto";
});


