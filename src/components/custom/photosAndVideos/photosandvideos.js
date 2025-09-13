
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/autoplay'; // Добавляем импорт для автопрокрутки
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules'; // Добавляем Autoplay модуль

import "./photosandvideos.scss"



const swiperMulti = new Swiper('.mySwiper', {
    modules: [Navigation, Pagination],
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    }
});