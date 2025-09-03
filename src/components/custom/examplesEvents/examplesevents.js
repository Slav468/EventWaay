import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

import "./examplesevents.scss"



var swiper = new Swiper(".mySwiper", {
    modules: [Navigation, Pagination],
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    spaceBetween: 50, // Добавляем отступы между слайдами (в пикселях)
    initialSlide: 3, // Начинаем с 4-го слайда (индексация с 0)
    
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});