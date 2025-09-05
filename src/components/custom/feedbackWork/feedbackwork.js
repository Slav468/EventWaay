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
				translate: ["-120%", 0, 0],
				rotate: [0, 0, 10],
			},
			next: {
				shadow: true,
				translate: ["120%", 0, 0],
				rotate: [0, 0, -10],
			},
		},
		slidesPerView: "auto",
		centeredSlides: true,
		spaceBetween: 30,
		initialSlide: 1,
		loop: false,
		navigation: {
			nextEl: componentRoot.querySelector('.swiper-button-next'),
			prevEl: componentRoot.querySelector('.swiper-button-prev'),
		},
		pagination: {
			el: componentRoot.querySelector('.swiper-pagination'),
			clickable: true,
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
	
	// Добавляем булавки на нитку
	const thread = componentRoot.querySelector('.curved-thread');
	const slides = componentRoot.querySelectorAll('.swiper-slide');
	if (!thread || !slides.length) return;
	
	// Вспомогательная функция: получить угол поворота элемента из его transform
	function getElementRotationDegrees(element) {
		const style = window.getComputedStyle(element);
		const transform = style.transform || style.webkitTransform || style.mozTransform;
		if (!transform || transform === 'none') return 0;

		// matrix(a, b, c, d, e, f)
		let match2d = transform.match(/matrix\(([^)]+)\)/);
		if (match2d) {
			const values = match2d[1].split(',').map(v => parseFloat(v.trim()));
			const a = values[0];
			const b = values[1];
			const angle = Math.atan2(b, a) * (180 / Math.PI);
			return angle;
		}

		// matrix3d(...)
		let match3d = transform.match(/matrix3d\(([^)]+)\)/);
		if (match3d) {
			const values = match3d[1].split(',').map(v => parseFloat(v.trim()));
			// Для поворота по Z угол вычисляется из первой колонки (a = m11, b = m12)
			const a = values[0];
			const b = values[1];
			const angle = Math.atan2(b, a) * (180 / Math.PI);
			return angle;
		}

		return 0;
	}
	
	// Функция для обновления позиций булавок
	function updatePins(animate = true) {
		const pins = thread.querySelectorAll('.pin');
		const threadRect = thread.getBoundingClientRect();
		const threadWidth = threadRect.width;
		const curveHeight = 80;
	
		// Если по какой-то причине кол-во булавок не совпадает — пересоздадим
		if (pins.length !== slides.length) {
			thread.querySelectorAll('.pin').forEach(pin => pin.remove());
			slides.forEach(() => {
				const pin = document.createElement('div');
				pin.className = 'pin';
				thread.appendChild(pin);
			});
		}
	
		const actualPins = thread.querySelectorAll('.pin');
		actualPins.forEach((pin, index) => {
			const slide = slides[index];
			if (!slide) return;
			
			const slideRect = slide.getBoundingClientRect();
			const leftPosition = slideRect.left + (slideRect.width / 2 - 30) - threadRect.left;
			const relativePosition = threadWidth > 0 ? (leftPosition / threadWidth) : 0;
			const verticalPosition = (curveHeight + 10) * Math.sin(relativePosition  * Math.PI);
			
			if (animate) {
				pin.style.transition = 'left 0.5s ease, top 0.5s ease, transform 0.5s ease';
			} else {
				pin.style.transition = 'none';
			}
			
			pin.style.left = `${leftPosition}px`;
			pin.style.top = `${verticalPosition - 5}px`;

			// Поворот булавки по углу слайда
			const angleDeg = getElementRotationDegrees(slide) || 0;
			pin.style.transform = `rotate(${angleDeg}deg)`;
		});
	}
	
	// Вызываем при загрузке и изменении размера окна
	updatePins();
	window.addEventListener('resize', updatePins);
	
	// Обновляем позиции булавок при смене и перемещении слайдов
	swiper.on('slideChange', () => updatePins(true));
	swiper.on('slideChangeTransitionEnd', () => updatePins(true));
	swiper.on('setTranslate', () => updatePins(false));
	swiper.on('progress', () => updatePins(false));
	
	// Добавляем небольшую задержку для полной инициализации
	setTimeout(updatePins, 30);
});
