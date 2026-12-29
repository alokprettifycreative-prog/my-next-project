
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectFade,
} from "swiper/modules";

export const heroSwiperConfig = {
  modules: [Autoplay, Pagination, Navigation, EffectFade],

  slidesPerView: 1,
  spaceBetween: 0,

  loop: true,
  speed: 1000,

  effect: "fade",

  fadeEffect: {
    crossFade: true,
  },

  autoplay: {
    delay: 4500,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },

  pagination: {
    clickable: true,
    el: ".hero-pagination",
  },

  navigation: {
    nextEl: ".hero-next",
    prevEl: ".hero-prev",
  },
};

//--


export const heroSwiper2Config = {
  modules: [Autoplay, Pagination, Navigation],

  slidesPerView: 3,
  spaceBetween: 25,

  loop: true,
  speed: 800,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  pagination: {
    clickable: true,
    el: ".contact-pagination",
  },

  navigation: {
    nextEl: ".contact-next",
    prevEl: ".contact-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    },

    576: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    992: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
  },
};

//--



export const heroSwiper3Config = {
  modules: [Autoplay, Pagination, Navigation],

  slidesPerView: "auto",
  spaceBetween: 20,

  loop: true,
  speed: 5000,

  autoplay: {
    delay: 0,
    disableOnInteraction: false,
    pauseOnMouseEnter: false,
  },

  effect: "slide",

  allowTouchMove: true,

  freeMode: {
    enabled: true,
    momentum: false,
  },

  pagination: {
    clickable: true,
    el: ".about-pagination",
  },

  navigation: {
    nextEl: ".about-next",
    prevEl: ".about-prev",
  },
};


//--

document.addEventListener("DOMContentLoaded", function () {
  const boxTrigger = document.querySelectorAll("[data-center-one]");
  const underlineTrigger = document.querySelectorAll("[data-center-two]");

  const boxForm = document.querySelector(".box-form");
  const underlineForm = document.querySelector(".underline-form");

  function openForm(form) {
    if (boxForm) boxForm.style.display = "none";
    if (underlineForm) underlineForm.style.display = "none";

    if (form) {
      form.style.display = "block";

      form.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }

  boxTrigger.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      openForm(boxForm);
    });
  });

  underlineTrigger.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      openForm(underlineForm);
    });
  });
});