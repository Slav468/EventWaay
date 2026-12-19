import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Swiper from 'swiper';
import { Navigation, Pagination, EffectCreative} from 'swiper/modules';

import "./feedbackwork.scss"

document.addEventListener('DOMContentLoaded', function() {
	// Находим корневой элемент компонента
	const componentRoot = document.querySelector('[data-fls-feedbackwork]');
	if (!componentRoot) return;

	// Инициализация Swiper только в рамках компонента
	const swiperEl = componentRoot.querySelector('.swiper-container');
	if (!swiperEl) return;

	const swiper = new Swiper(swiperEl, {
		modules: [Navigation, Pagination, EffectCreative],
		effect: 'creative',
		creativeEffect: {
			prev: {
				shadow: true,
				translate: ["-125%", "-35px", 0],
				rotate: [0, 0, 10],
			},
			next: {
				shadow: true,
				translate: ["125%", "-35px", 0],
				rotate: [0, 0, -10],
			},
		},
		slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 30,
        initialSlide: 2,
		loop: false,
		navigation: {
			nextEl: componentRoot.querySelector('.swiper-button-next'),
			prevEl: componentRoot.querySelector('.swiper-button-prev'),
		},
		pagination: {
			el: componentRoot.querySelector('.swiper-pagination'),
			clickable: true,
			dynamicBullets: true, // Основное свойство
    		dynamicMainBullets: 5 // Количество видимых точек
			
		},
		breakpoints: {
			320: {
				spaceBetween: 15
			},
			768: {
				spaceBetween: 30
			}
		}
	});
});