import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/autoplay'; // Добавляем импорт для автопрокрутки
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation, Pagination } from 'swiper/modules'; // Добавляем Autoplay модуль
import './examplesevents.scss';


var swiper = new Swiper('.mySwiperExamplesevents', {
  modules: [Navigation, Pagination, Autoplay], // Добавляем Autoplay в модули
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 'auto',
  spaceBetween: 50,
  initialSlide: 3,

  // Настройки автопрокрутки
  autoplay: {
    delay: 3000, // Интервал между переключениями в миллисекундах (3 секунды)
    disableOnInteraction: false, // Продолжать автопрокрутку после взаимодействия пользователя
    pauseOnMouseEnter: true, // Пауза при наведении мыши на слайдер
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // Дополнительные опции для лучшего UX
  loop: false, // Бесконечная прокрутка
  speed: 800, // Скорость перехода между слайдами
});
