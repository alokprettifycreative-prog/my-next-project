export function initForms() {
  const controller = new AbortController();
  const { signal } = controller;

  const boxTrigger = document.querySelectorAll("[data-center-one]");
  const underlineTrigger = document.querySelectorAll("[data-center-two]");
  const closeButtons = document.querySelectorAll("[data-close]");

  const boxForm = document.querySelector(".box-form");
  const underlineForm = document.querySelector(".underline-form");

  // opens the given form and closes the other; null closes both
  function openForm(form) {
    boxForm?.classList.toggle("is-open", form === boxForm);
    underlineForm?.classList.toggle("is-open", form === underlineForm);
  }

  boxTrigger.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openForm(boxForm);
    }, { signal });
  });

  underlineTrigger.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openForm(underlineForm);
    }, { signal });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => openForm(null), { signal });
  });

  // close with the Esc key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") openForm(null);
  }, { signal });

  // cleanup for useEffect
  return () => {
    openForm(null);
    controller.abort();
  };
}