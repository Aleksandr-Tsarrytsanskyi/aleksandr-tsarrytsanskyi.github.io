
import GLightbox from 'glightbox';

document.addEventListener('DOMContentLoaded', () => {

    const cards = document.querySelectorAll('[data-project-card]');

    cards.forEach((card, index) => {

        const links = card.querySelectorAll('.js-project-gallery');

        if (!links.length) return;

        const galleryClass = `project-gallery-${index}`;

        links.forEach(link => {
            link.classList.add(galleryClass);
        });

        GLightbox({
            selector: `.${galleryClass}`,

            loop: true,
            touchNavigation: true,
            keyboardNavigation: true,

            arrows: true,
            draggable: true,
            zoomable: true,

            closeButton: true,
            closeOnOutsideClick: true,

            openEffect: 'fade',
            closeEffect: 'fade',
            slideEffect: 'slide',

            preload: true
        });

    });

});
