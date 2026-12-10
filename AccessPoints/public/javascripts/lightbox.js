
import GLightbox from 'glightbox';

document.addEventListener('DOMContentLoaded', () => {

    // Находим все карточки с галереями
    const cards = document.querySelectorAll('[data-project-card]');

    cards.forEach((card, index) => {

        // Уникальный селектор для каждой карточки
        const gallerySelector = `.project-gallery-${index}`;

        // Назначаем класс всем ссылкам внутри карточки
        const links = card.querySelectorAll('.js-project-gallery');

        links.forEach(link => {
            link.classList.add(`project-gallery-${index}`);
        });

        // Создаём отдельную галерею
        GLightbox({
            selector: gallerySelector,
            loop: true,
            touchNavigation: true,
            keyboardNavigation: true,
            zoomable: true,
            draggable: true,
            closeButton: true,
            closeOnOutsideClick: true,
             arrows: true,
            openEffect: 'fade',
            closeEffect: 'fade',
            slideEffect: 'slide',
            preload: true
        });

    });

});
