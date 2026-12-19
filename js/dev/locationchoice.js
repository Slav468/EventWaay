import { S as Swiper, N as Navigation, P as Pagination } from "./faq.min.js";
function initLocationChoiceSliders() {
  const slides = document.querySelectorAll(".location-choice__slide");
  if (!slides.length) return;
  slides.forEach((slide, slideIndex) => {
    const sliderContainer = slide.querySelector(".location-choice__slider");
    const heroImage = slide.querySelector(".location-choice__hero");
    const thumbsContainer = slide.querySelector(".thumbs-container");
    const thumbImages = thumbsContainer ? thumbsContainer.querySelectorAll("img") : [];
    const navigationContainer = slide.querySelector(".location-choice__navigation");
    const thumbsSlider = slide.querySelector(".thumbs-slider");
    if (!sliderContainer || !heroImage || !thumbImages.length || !navigationContainer || !thumbsSlider) {
      console.log("Не все элементы найдены для слайда", slideIndex);
      return;
    }
    sliderContainer.style.display = "block";
    heroImage.style.display = "none";
    const swiperWrapper = sliderContainer.querySelector(".swiper-wrapper");
    swiperWrapper.innerHTML = "";
    const mainSlide = document.createElement("div");
    mainSlide.className = "swiper-slide";
    mainSlide.innerHTML = `<img class="location-choice__hero-slide" src="${heroImage.src}" alt="${heroImage.alt}">`;
    swiperWrapper.appendChild(mainSlide);
    thumbImages.forEach((thumb) => {
      const slideElement = document.createElement("div");
      slideElement.className = "swiper-slide";
      slideElement.innerHTML = `<img class="location-choice__hero-slide" src="${thumb.src}" alt="${thumb.alt}">`;
      swiperWrapper.appendChild(slideElement);
    });
    const prevEl = navigationContainer.querySelector(".swiper-button-prev");
    const nextEl = navigationContainer.querySelector(".swiper-button-next");
    const paginationEl = navigationContainer.querySelector(".swiper-pagination");
    const mainSwiper = new Swiper(sliderContainer, {
      modules: [Navigation, Pagination],
      observer: true,
      observeParents: true,
      slidesPerView: 1,
      spaceBetween: 0,
      speed: 800,
      loop: false,
      pagination: {
        el: paginationEl,
        clickable: true,
        renderBullet: function(index, className) {
          const totalSlides = this.slides.length;
          if (totalSlides <= 4) {
            return '<span class="' + className + '"></span>';
          }
          const currentSlide = this.activeIndex;
          const maxVisible = 4;
          let startIndex = Math.max(0, currentSlide - Math.floor(maxVisible / 2));
          let endIndex = Math.min(totalSlides - 1, startIndex + maxVisible - 1);
          if (endIndex === totalSlides - 1) {
            startIndex = Math.max(0, endIndex - maxVisible + 1);
          }
          if (index >= startIndex && index <= endIndex) {
            return '<span class="' + className + '"></span>';
          }
          return '<span class="' + className + ' swiper-pagination-bullet-hidden"></span>';
        }
      },
      navigation: {
        prevEl,
        nextEl
      },
      on: {
        init: function() {
          updateThumbActiveState(this.activeIndex);
          scrollThumbsToActive(this.activeIndex);
          updatePaginationVisibility(this);
        },
        slideChange: function() {
          updateThumbActiveState(this.activeIndex);
          scrollThumbsToActive(this.activeIndex);
          updatePaginationVisibility(this);
        }
      }
    });
    function updatePaginationVisibility(swiper) {
      const totalSlides = swiper.slides.length;
      if (totalSlides <= 5) return;
      const bullets = paginationEl.querySelectorAll(".swiper-pagination-bullet");
      const currentSlide = swiper.activeIndex;
      const maxVisible = 5;
      let startIndex = Math.max(0, currentSlide - Math.floor(maxVisible / 2));
      let endIndex = Math.min(totalSlides - 1, startIndex + maxVisible - 1);
      if (endIndex === totalSlides - 1) {
        startIndex = Math.max(0, endIndex - maxVisible + 1);
      }
      bullets.forEach((bullet, index) => {
        if (index >= startIndex && index <= endIndex) {
          bullet.classList.remove("swiper-pagination-bullet-hidden");
        } else {
          bullet.classList.add("swiper-pagination-bullet-hidden");
        }
      });
    }
    function updateThumbActiveState(activeIndex) {
      thumbImages.forEach((thumb, index) => {
        thumb.classList.toggle("active", index === activeIndex - 1);
      });
    }
    function scrollThumbsToActive(activeIndex) {
      if (activeIndex === 0) return;
      const thumbIndex = activeIndex - 1;
      if (thumbIndex >= 0 && thumbIndex < thumbImages.length) {
        const activeThumb = thumbImages[thumbIndex];
        const thumbWidth = activeThumb.offsetWidth + 10;
        const scrollPosition = thumbIndex * thumbWidth;
        thumbsSlider.scrollTo({
          left: scrollPosition,
          behavior: "smooth"
        });
      }
    }
    thumbImages.forEach((thumb, index) => {
      thumb.addEventListener("click", (e) => {
        e.preventDefault();
        mainSwiper.slideTo(index + 1);
      });
    });
    updateThumbActiveState(0);
  });
}
document.addEventListener("DOMContentLoaded", initLocationChoiceSliders);
