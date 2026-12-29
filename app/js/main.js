export function initForms() {
  const controller = new AbortController();
  const { signal } = controller;

  const boxTrigger = document.querySelectorAll("[data-center-one]");
  const underlineTrigger = document.querySelectorAll("[data-center-two]");

  const boxForm = document.querySelector(".box-form");
  const underlineForm = document.querySelector(".underline-form");

  function openForm(form) {
    if (boxForm) boxForm.style.display = "none";
    if (underlineForm) underlineForm.style.display = "none";

    if (form) {
      form.style.display = "block";
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    }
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

  // removes the listeners, so they are never added twice
  return () => controller.abort();
}