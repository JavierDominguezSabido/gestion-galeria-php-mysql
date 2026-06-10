function loadUltimasObrasStyles() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = './css/ultimas_obras.css';
    document.head.appendChild(link);
}

export async function renderUltimasObras(parent = document.body) {
    loadUltimasObrasStyles();

    const section = document.createElement('section');
    section.id = 'ultimas-obras';
    section.innerHTML = '<p>Cargando últimas obras...</p>';
    parent.appendChild(section);

    try {
        const response = await fetch('./php/ultimas_obras.php');
        const obras = await response.json();

        if (obras.error || obras.length === 0) throw new Error(obras.error || 'No hay obras disponibles');

        section.innerHTML = '';

        const titulo = document.createElement('h2');
        titulo.className = 'ultimas-obras-titulo';
        titulo.textContent = 'Echa un vistazo a nuestras últimas publicaciones';
        section.appendChild(titulo);

        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';

        const track = document.createElement('div');
        track.className = 'carousel-track';

        obras.forEach((obra) => {
            const card = document.createElement('div');
            card.className = 'obra-card';

            const media = document.createElement('div');
            media.className = 'obra-media';

            const img = document.createElement('img');
            img.src = obra.ruta_archivo;
            img.alt = obra.titulo;
            img.className = 'obra-img';

            const info = document.createElement('div');
            info.className = 'obra-info';

            const title = document.createElement('h3');
            title.textContent = obra.titulo;
            title.className = 'obra-titulo';

            const author = document.createElement('p');
            author.textContent = `Autor: ${obra.autor}`;
            author.className = 'obra-autor';

            info.appendChild(title);
            info.appendChild(author);
            media.appendChild(img);
            media.appendChild(info);
            card.appendChild(media);

            // Mostrar/ocultar info solo en móviles/tablets
            card.addEventListener('click', () => {
                if (window.innerWidth < 1024) {
                    card.classList.toggle('show-info');
                }
            });

            track.appendChild(card);
        });

        wrapper.appendChild(track);

        const prevBtn = document.createElement('button');
        prevBtn.className = 'carousel-button prev-button';
        prevBtn.innerHTML = '&#10094;';
        const nextBtn = document.createElement('button');
        nextBtn.className = 'carousel-button next-button';
        nextBtn.innerHTML = '&#10095;';

        wrapper.appendChild(prevBtn);
        wrapper.appendChild(nextBtn);
        section.appendChild(wrapper);

        // Carrusel
        let currentIndex = 0;
        const getCardsPerView = () => (window.innerWidth >= 1024 ? 4 : window.innerWidth >= 600 ? 2 : 1);

        const updateCarousel = () => {
            const cardsPerView = getCardsPerView();
            const offset = -currentIndex * (100 / cardsPerView);
            track.style.transform = `translateX(${offset}%)`;
        };

        nextBtn.onclick = () => {
            const maxIndex = Math.ceil(obras.length / getCardsPerView()) - 1;
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        };

        prevBtn.onclick = () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        };

        // Ajustar comportamiento responsive al redimensionar
        window.addEventListener('resize', () => {
            updateCarousel();
            if (window.innerWidth >= 1024) {
                document.querySelectorAll('.obra-card.show-info').forEach(card => {
                    card.classList.remove('show-info');
                });
            }
        });

        updateCarousel();

        // Swipe
        let startX = 0;
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        track.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) nextBtn.click();
                else prevBtn.click();
            }
        });

        // Eliminar clases .show-info si ya cargamos en modo escritorio
        if (window.innerWidth >= 1024) {
            document.querySelectorAll('.obra-card.show-info').forEach(card => {
                card.classList.remove('show-info');
            });
        }

    } catch (error) {
        section.innerHTML = `<p>Error al cargar las obras: ${error.message}</p>`;
    }
}
