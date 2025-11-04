document.addEventListener('DOMContentLoaded', () => {
    const mainImage = document.querySelector('.main-image');
    const thumbnails = document.querySelectorAll('.thumbnail-item');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const themeToggle = document.querySelector('.theme-toggle');
    const audio = document.getElementById('background-music');
    const musicToggleButton = document.getElementById('music-toggle');
    const volumeControl = document.getElementById('volume-control');

    const images = [
        'tmbita2_1.webp',
        'tmbita3.webp', 
        'tarziabrimarcos.webp',
        'timbitalomonaco.webp'
    ];

    let currentImageIndex = 0;
    let autoTransitionInterval;

    // Función para actualizar la imagen principal y las miniaturas
    function updateImage(index) {
        mainImage.src = images[index];

        thumbnails.forEach((thumbnail, i) => {
            thumbnail.classList.toggle('active', i === index);
        });
    }

    // Función para cambiar a la siguiente imagen
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateImage(currentImageIndex);
    }

    // Función para iniciar transición automática
    function startAutoTransition() {
        // Limpiar cualquier intervalo existente
        if (autoTransitionInterval) {
            clearInterval(autoTransitionInterval);
        }
        
        // Establecer nuevo intervalo
        autoTransitionInterval = setInterval(nextImage, 5000);
    }

    // Eventos de navegación manual
    nextButton.addEventListener('click', () => {
        // Reiniciar el intervalo al hacer clic manualmente
        clearInterval(autoTransitionInterval);
        nextImage();
        startAutoTransition();
    });

    prevButton.addEventListener('click', () => {
        // Reiniciar el intervalo al hacer clic manualmente
        clearInterval(autoTransitionInterval);
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateImage(currentImageIndex);
        startAutoTransition();
    });

    // Evento de miniaturas
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', () => {
            // Reiniciar el intervalo al seleccionar una miniatura
            clearInterval(autoTransitionInterval);
            currentImageIndex = index;
            updateImage(currentImageIndex);
            startAutoTransition();
        });
    });

    // Modo oscuro/claro
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    // Controles de música
    musicToggleButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            musicToggleButton.textContent = 'Pausar Música';
            musicToggleButton.classList.add('playing');
        } else {
            audio.pause();
            musicToggleButton.textContent = 'Reproducir Música';
            musicToggleButton.classList.remove('playing');
        }
    });

    volumeControl.addEventListener('input', () => {
        audio.volume = volumeControl.value;
    });

    // Inicializar la primera imagen y comenzar transición automática
    updateImage(currentImageIndex);
    startAutoTransition();
});