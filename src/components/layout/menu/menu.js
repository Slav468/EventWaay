// Підключення функціоналу "Чортоги Фрілансера"
import { addTouchAttr, bodyLockStatus, bodyLockToggle, FLS } from "@js/common/functions.js"

import './menu.scss'

export function menuInit() {
	document.addEventListener("click", function (e) {
		if (bodyLockStatus && e.target.closest('[data-fls-menu]')) {
			bodyLockToggle()
			document.documentElement.toggleAttribute("data-fls-menu-open")
		}
	})
}
document.querySelector('[data-fls-menu]') ?
	window.addEventListener('load', menuInit) : null


	class MenuDropdown {
    constructor() {
        this.dropdownItems = document.querySelectorAll('.menu__item--dropdown');
        this.menuOpen = document.querySelector('[data-fls-menu-open]');
        this.init();
    }

    init() {
        this.dropdownItems.forEach(item => {
            const arrow = item.querySelector('.menu__arroy');
            const dropdownMenu = item.querySelector('.dropdown-menu');
            const menuLink = item.querySelector('.menu__link');

            // Для десктопов - по наведению
            if (window.innerWidth > 1500) {
                item.addEventListener('mouseenter', () => {
                    this.openDropdown(item);
                });

                item.addEventListener('mouseleave', () => {
                    this.closeDropdown(item);
                });
            }

            // Для мобильных - по клику на стрелку
            arrow.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                if (window.innerWidth <= 1500) {
                    this.toggleDropdown(item);
                }
            });

            // Клик по ссылке меню на мобильных
            menuLink.addEventListener('click', (e) => {
                if (window.innerWidth <= 1500 && item.classList.contains('menu__item--dropdown')) {
                    e.preventDefault();
                    this.toggleDropdown(item);
                }
            });
        });

        // Закрытие dropdown при клике вне меню
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.menu__item--dropdown')) {
                this.closeAllDropdowns();
            }
        });

        // Закрытие по Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllDropdowns();
            }
        });

        // Обработка изменения размера окна
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1500) {
                this.closeAllDropdowns();
            }
        });
    }

    openDropdown(item) {
        this.closeAllDropdowns();
        const dropdownMenu = item.querySelector('.dropdown-menu');
        const arrow = item.querySelector('.menu__arroy');
        
        dropdownMenu.classList.add('show');
        arrow.classList.add('active');
        item.classList.add('active');
    }

    closeDropdown(item) {
        const dropdownMenu = item.querySelector('.dropdown-menu');
        const arrow = item.querySelector('.menu__arroy');
        
        dropdownMenu.classList.remove('show');
        arrow.classList.remove('active');
        item.classList.remove('active');
    }

    toggleDropdown(item) {
        const isOpen = item.classList.contains('active');
        
        if (isOpen) {
            this.closeDropdown(item);
        } else {
            this.openDropdown(item);
        }
    }

    closeAllDropdowns() {
        this.dropdownItems.forEach(item => {
            this.closeDropdown(item);
        });
    }
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    new MenuDropdown();
});