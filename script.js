// script.js

// Бургер-меню
document.addEventListener('DOMContentLoaded', function() {
    // Создаем элементы для бургер-меню
    createMobileMenu();
    
    // Инициализируем слайдер проектов
    initProjectsSlider();
    
    // Инициализируем модальные окна
    initModals();
    
    // Инициализируем обработчик формы
    initFormHandler();
});

// Создание мобильного меню
function createMobileMenu() {
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    const contact = document.querySelector('.contact');
    
    // Создаем кнопку бургер-меню
    const mobileMenuToggle = document.createElement('div');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;
    
    // Вставляем кнопку перед правой частью хедера
    document.querySelector('.right-header').prepend(mobileMenuToggle);
    
    // Создаем мобильное меню
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <nav class="mobile-nav">
            <ul>
                <li><a href="#">О нас</a></li>
                <li><a href="#">Проекты</a></li>
                <li><a href="#">Материалы</a></li>
                <li><a href="#">Отзывы</a></li>
            </ul>
        </nav>
        <div class="mobile-contact">+7 999 999 99 99</div>
        <button class="mobile-menu-close">×</button>
    `;
    
    document.body.appendChild(mobileMenu);
    
    // Обработчики событий для бургер-меню
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    document.querySelector('.mobile-menu-close').addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Закрытие меню при клике на ссылку
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Слайдер проектов
function initProjectsSlider() {
    const projectsContainer = document.querySelector('.flex');
    const images = projectsContainer.querySelectorAll('img');
    
    if (images.length === 0) return;
    
    // Создаем контейнер для слайдера
    const sliderContainer = document.createElement('div');
    sliderContainer.className = 'projects-slider';
    sliderContainer.innerHTML = `
        <div class="slider-wrapper">
            <div class="slider-track"></div>
        </div>
        <div class="slider-controls">
            <button class="slider-prev">‹</button>
            <div class="slider-dots"></div>
            <button class="slider-next">›</button>
        </div>
    `;
    
    // Заменяем оригинальный контейнер на слайдер
    projectsContainer.parentNode.replaceChild(sliderContainer, projectsContainer);
    
    const sliderTrack = sliderContainer.querySelector('.slider-track');
    const dotsContainer = sliderContainer.querySelector('.slider-dots');
    
    // Добавляем изображения в слайдер
    images.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.appendChild(img.cloneNode(true));
        sliderTrack.appendChild(slide);
        
        // Добавляем точку
        const dot = document.createElement('button');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.setAttribute('data-slide', index);
        dotsContainer.appendChild(dot);
    });
    
    const slides = sliderContainer.querySelectorAll('.slide');
    const dots = sliderContainer.querySelectorAll('.dot');
    let currentSlide = 0;
    
    // Функция показа слайда
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        // Анимация перехода
        //sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Обработчики для кнопок
    sliderContainer.querySelector('.slider-next').addEventListener('click', function() {
        let nextSlide = currentSlide + 1;
        if (nextSlide >= slides.length) nextSlide = 0;
        showSlide(nextSlide);
    });
    
    sliderContainer.querySelector('.slider-prev').addEventListener('click', function() {
        let prevSlide = currentSlide - 1;
        if (prevSlide < 0) prevSlide = slides.length - 1;
        showSlide(prevSlide);
    });
    
    // Обработчики для точек
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            showSlide(slideIndex);
        });
    });
    
    // Автопрокрутка
    let slideInterval = setInterval(() => {
        let nextSlide = currentSlide + 1;
        if (nextSlide >= slides.length) nextSlide = 0;
        showSlide(nextSlide);
    }, 5000);
    
    // Остановка автопрокрутки при наведении
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            let nextSlide = currentSlide + 1;
            if (nextSlide >= slides.length) nextSlide = 0;
            showSlide(nextSlide);
        }, 5000);
    });
}

// Модальные окна
function initModals() {
    // Создаем модальное окно для проектов
    const projectModal = document.createElement('div');
    projectModal.className = 'modal project-modal';
    projectModal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <img src="" alt="" class="modal-image">
            <div class="modal-info">
                <h3 class="modal-title">Проект</h3>
                <p class="modal-description">Описание проекта будет здесь</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(projectModal);
    
    // Обработчики для модального окна
    const modalClose = projectModal.querySelector('.modal-close');
    modalClose.addEventListener('click', function() {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    projectModal.addEventListener('click', function(e) {
        if (e.target === projectModal) {
            projectModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Открытие модального окна при клике на проект
    document.addEventListener('click', function(e) {
        if (e.target.closest('.slide img')) {
            const img = e.target.closest('.slide img');
            const modalImg = projectModal.querySelector('.modal-image');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            projectModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
}

// Обработчик формы
function initFormHandler() {
    const form = document.querySelector('.form form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        
        // Валидация
        if (!name.trim()) {
            showNotification('Пожалуйста, введите ваше имя', 'error');
            return;
        }
        
        // Имитация отправки
        showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
        form.reset();
    });
}

// Всплывающие уведомления
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Автоматическое скрытие
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}