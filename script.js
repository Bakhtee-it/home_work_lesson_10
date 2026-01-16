// Модалки простые
// const modalOpenBtns = document.querySelectorAll('.open-modal');
// const modalCloseBtn = document.querySelector('.close-modal')

// const modals = document.querySelectorAll('.modal');

// modalCloseBtn.addEventListener('click', () => {
//   modal.classList.remove('open');
// });

// modalOpenBtns.forEach((item) => {
//   item.addEventListener('click', () => {
//     modals[0].classList.add('open');
//   });
// })

// Модалки продвинутые
const openModalButtons = document.querySelectorAll(
  '[data-modal-action="open-modal"]'
);
const closeModalButtons = document.querySelectorAll(
  '[data-modal-action="close-modal"]'
);
const modalWindows = document.querySelectorAll('[data-modal-action="modal"]');

openModalButtons.forEach((btn) => {
  btn.addEventListener("click", openModal);
});

closeModalButtons.forEach((btn) => {
  btn.addEventListener("click", closeModal);
});

function openModal(event) {
  modalWindows.forEach((modal) => {
    if (
      modal.getAttribute("data-modal") ===
      event.target.getAttribute("data-modal")
    ) {
      modal.classList.add("open");
    }
  });
}

function closeModal(event) {
  modalWindows.forEach((modal) => {
    if (
      modal.getAttribute("data-modal") ===
      event.target.getAttribute("data-modal")
    ) {
      modal.classList.remove("open");
    }
  });
}

// добавил обработчик клика на overlay модального окна.
// Если клик произошёл именно по overlay, модальное окно закрывается.
// При кликах внутри контента закрытие не происходит

modalWindows.forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("open");
    }
  });
});

// Аккордионы
const accordions = document.querySelectorAll(".accordion__container");

function toggleAccordion(event) {
  const header = event.target.closest(".accordion__header");
  if (!header) return;

  const accordionContainer =
    header.closest("[accordion-type]") ??
    header.closest(".accordion__container");

  const accordionType =
    header.closest("[accordion-type]")?.getAttribute("accordion-type") ??
    "multi";

  const parentElement = header.closest("[accordion-id]");
  const accordionState = parentElement.getAttribute("accordion-state");

  if (accordionType === "single") {
    const items = accordionContainer.querySelectorAll("[accordion-id]");
    items.forEach((item) => {
      item.setAttribute("accordion-state", "closed");
    });
  }

  parentElement.setAttribute(
    "accordion-state",
    accordionState === "closed" ? "open" : "closed"
  );
}

accordions.forEach((accordion) => {
  accordion.addEventListener("click", toggleAccordion);
});
