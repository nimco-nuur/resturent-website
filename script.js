


const MenuOpenButton  = document.querySelector("#menu-open-button");
const MenuCloseButton = document.querySelector("#menu-close-button");

MenuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});

MenuCloseButton.addEventListener("click", () => MenuOpenButton.click());


const swiper = new Swiper('.mySwiper', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  }, // <-- comma halkan waa muhiim

  // Pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Responsive breakpoints
  breakpoints: {
    0: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1025: {
      slidesPerView: 3
    }
  }
});
