import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import "./locationchoice.scss"
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

function initLocationChoiceSliders() {
    const slides = document.querySelectorAll('.location-choice__slide');
    if (!slides.length) return;

    slides.forEach((slide, slideIndex) => {
        const sliderContainer = slide.querySelector('.location-choice__slider');
        const heroImage = slide.querySelector('.location-choice__hero');
        const thumbsContainer = slide.querySelector('.thumbs-container');
        const thumbImages = thumbsContainer ? thumbsContainer.querySelectorAll('img') : [];
        const navigationContainer = slide.querySelector('.location-choice__navigation');
        const thumbsSlider = slide.querySelector('.thumbs-slider');
        
        if (!sliderContainer || !heroImage || !thumbImages.length || !navigationContainer || !thumbsSlider) {
            console.log('Не все элементы найдены для слайда', slideIndex);
            return;
        }

        // Показываем слайдер и скрываем основное изображение
        sliderContainer.style.display = 'block';
        heroImage.style.display = 'none';

        // Создаем слайды
        const swiperWrapper = sliderContainer.querySelector('.swiper-wrapper');
        swiperWrapper.innerHTML = '';

        // Добавляем основной слайд (из heroImage)
        const mainSlide = document.createElement('div');
        mainSlide.className = 'swiper-slide';
        mainSlide.innerHTML = `<img class="location-choice__hero-slide" src="${heroImage.src}" alt="${heroImage.alt}">`;
        swiperWrapper.appendChild(mainSlide);

        // Добавляем слайды для миниатюр
        thumbImages.forEach(thumb => {
            const slideElement = document.createElement('div');
            slideElement.className = 'swiper-slide';
            slideElement.innerHTML = `<img class="location-choice__hero-slide" src="${thumb.src}" alt="${thumb.alt}">`;
            swiperWrapper.appendChild(slideElement);
        });

        // Получаем элементы навигации и пагинации из нового расположения
        const prevEl = navigationContainer.querySelector('.swiper-button-prev');
        const nextEl = navigationContainer.querySelector('.swiper-button-next');
        const paginationEl = navigationContainer.querySelector('.swiper-pagination');

        // Создаем основной слайдер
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
                renderBullet: function (index, className) {
                    // Ограничиваем отображение до 4 точек
                    const totalSlides = this.slides.length;
                    
                    if (totalSlides <= 4) {
                        // Если слайдов 4 или меньше, показываем все
                        return '<span class="' + className + '"></span>';
                    }
                    
                    // Логика для отображения только 4 точек
                    const currentSlide = this.activeIndex;
                    const maxVisible = 4;
                    
                    // Определяем диапазон видимых точек
                    let startIndex = Math.max(0, currentSlide - Math.floor(maxVisible / 2));
                    let endIndex = Math.min(totalSlides - 1, startIndex + maxVisible - 1);
                    
                    // Корректируем startIndex, если endIndex достиг конца
                    if (endIndex === totalSlides - 1) {
                        startIndex = Math.max(0, endIndex - maxVisible + 1);
                    }
                    
                    // Показываем точку только если она в видимом диапазоне
                    if (index >= startIndex && index <= endIndex) {
                        return '<span class="' + className + '"></span>';
                    }
                    
                    // Скрываем лишние точки
                    return '<span class="' + className + ' swiper-pagination-bullet-hidden"></span>';
                },
            },
            
            navigation: {
                prevEl: prevEl,
                nextEl: nextEl,
            },
            
            on: {
                init: function() {
                    console.log(`Swiper ${slideIndex + 1} initialized`);
                    // Обновляем активное состояние миниатюр
                    updateThumbActiveState(this.activeIndex);
                    // Прокручиваем миниатюры к активному слайду
                    scrollThumbsToActive(this.activeIndex);
                    // Обновляем видимость точек пагинации
                    updatePaginationVisibility(this);
                },
                
                slideChange: function() {
                    // Обновляем активное состояние миниатюр при смене слайда
                    updateThumbActiveState(this.activeIndex);
                    // Прокручиваем миниатюры к активному слайду
                    scrollThumbsToActive(this.activeIndex);
                    // Обновляем видимость точек пагинации
                    updatePaginationVisibility(this);
                }
            }
        });

        // Функция для обновления видимости точек пагинации
        function updatePaginationVisibility(swiper) {
            const totalSlides = swiper.slides.length;
            if (totalSlides <= 5) return;
            
            const bullets = paginationEl.querySelectorAll('.swiper-pagination-bullet');
            const currentSlide = swiper.activeIndex;
            const maxVisible = 5;
            
            // Определяем диапазон видимых точек
            let startIndex = Math.max(0, currentSlide - Math.floor(maxVisible / 2));
            let endIndex = Math.min(totalSlides - 1, startIndex + maxVisible - 1);
            
            // Корректируем startIndex, если endIndex достиг конца
            if (endIndex === totalSlides - 1) {
                startIndex = Math.max(0, endIndex - maxVisible + 1);
            }
            
            // Обновляем видимость точек
            bullets.forEach((bullet, index) => {
                if (index >= startIndex && index <= endIndex) {
                    bullet.classList.remove('swiper-pagination-bullet-hidden');
                } else {
                    bullet.classList.add('swiper-pagination-bullet-hidden');
                }
            });
        }

        // Функция для обновления активного состояния миниатюр
        function updateThumbActiveState(activeIndex) {
            thumbImages.forEach((thumb, index) => {
                // +1 потому что 0-й слайд - основное изображение
                thumb.classList.toggle('active', index === activeIndex - 1);
            });
        }

        // Функция для прокрутки миниатюр к активному слайду
        function scrollThumbsToActive(activeIndex) {
            if (activeIndex === 0) return; // Пропускаем основной слайд
            
            const thumbIndex = activeIndex - 1; // Индекс миниатюры
            if (thumbIndex >= 0 && thumbIndex < thumbImages.length) {
                const activeThumb = thumbImages[thumbIndex];
                const thumbWidth = activeThumb.offsetWidth + 10; // ширина + gap
                const scrollPosition = thumbIndex * thumbWidth;
                
                // Плавная прокрутка к активной миниатюре
                thumbsSlider.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                });
            }
        }

        // Обработчик кликов по миниатюрам
        thumbImages.forEach((thumb, index) => {
            thumb.addEventListener('click', (e) => {
                e.preventDefault();
                mainSwiper.slideTo(index + 1); // +1 потому что 0-й слайд - основное изображение
            });
        });

        // Инициализируем активное состояние
        updateThumbActiveState(0);
    });
}

document.addEventListener('DOMContentLoaded', initLocationChoiceSliders);