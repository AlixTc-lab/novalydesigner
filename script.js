
/* =====================================
   NOVALYDESIGNER
   JAVASCRIPT PRINCIPAL
===================================== */


/* =====================================
   1. MENÚ HAMBURGUESA
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

        });

        // Cerrar menú al seleccionar una sección

        const menuLinks = navMenu.querySelectorAll("a");

        menuLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

            });

        });

    }


    /* =====================================
       2. CARRUSELES INDEPENDIENTES
    ===================================== */

    const sliders = document.querySelectorAll(".slider-container");

    sliders.forEach(function (slider) {

        const track = slider.querySelector(".slider-track");
        const slides = slider.querySelectorAll(".slide");

        const prevButton = slider.querySelector(".slider-btn.prev");
        const nextButton = slider.querySelector(".slider-btn.next");

        const dotsContainer = slider.nextElementSibling;

        if (!track || slides.length === 0) {
            return;
        }

        let currentIndex = 0;

        const totalSlides = slides.length;


        // Crear puntos de navegación

        if (dotsContainer && dotsContainer.classList.contains("slider-dots")) {

            dotsContainer.innerHTML = "";

            slides.forEach(function (_, index) {

                const dot = document.createElement("button");

                dot.type = "button";
                dot.classList.add("dot");

                dot.setAttribute("aria-label", "Ir a la imagen " + (index + 1));

                if (index === 0) {
                    dot.classList.add("active");
                }

                dot.addEventListener("click", function () {

                    currentIndex = index;

                    updateSlider();

                });

                dotsContainer.appendChild(dot);

            });

        }


        // Actualizar posición del carrusel

        function updateSlider() {

            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            if (dotsContainer && dotsContainer.classList.contains("slider-dots")) {

                const dots = dotsContainer.querySelectorAll(".dot");

                dots.forEach(function (dot, index) {

                    dot.classList.toggle("active", index === currentIndex);

                });

            }

            if (prevButton) {

                prevButton.disabled = totalSlides <= 1;

            }

            if (nextButton) {

                nextButton.disabled = totalSlides <= 1;

            }

        }


        // Botón anterior

        if (prevButton) {

            prevButton.addEventListener("click", function () {

                currentIndex--;

                if (currentIndex < 0) {

                    currentIndex = totalSlides - 1;

                }

                updateSlider();

            });

        }


        // Botón siguiente

        if (nextButton) {

            nextButton.addEventListener("click", function () {

                currentIndex++;

                if (currentIndex >= totalSlides) {

                    currentIndex = 0;

                }

                updateSlider();

            });

        }


        // Inicializar carrusel

        updateSlider();

    });

});


/* =====================================
   3. VENTANA EMERGENTE (MODAL)
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("modal");

    const modalTitle = document.getElementById("modalTitle");

    const modalImage = document.getElementById("modalImage");

    const modalDesc = document.getElementById("modalDesc");

    const modalBtn = document.getElementById("modalBtn");

    const modalClose = document.getElementById("modalClose");


    // Verificar que existan todos los elementos

    if (
        !modal ||
        !modalTitle ||
        !modalImage ||
        !modalDesc ||
        !modalBtn ||
        !modalClose
    ) {
        return;
    }


    // Seleccionar todas las tarjetas interactivas

    const serviceCards = document.querySelectorAll(".clickable-format");


    // Número de WhatsApp

    const whatsappNumber = "525524084019";


    // Abrir modal al hacer clic en una tarjeta

    serviceCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const title = card.dataset.title || "Información del servicio";

            const image = card.dataset.img || "";

            const description = card.dataset.desc || "Solicita más información sobre este servicio.";

            const message = card.dataset.msg || "Hola, quisiera más información sobre sus servicios.";


            // Colocar información en el modal

            modalTitle.textContent = title;

            modalDesc.textContent = description;

            if (image) {

                modalImage.src = image;

                modalImage.style.display = "block";

            } else {

                modalImage.style.display = "none";

            }


            // Crear enlace personalizado de WhatsApp

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);


            modalBtn.href = whatsappURL;

            modalBtn.target = "_blank";

            modalBtn.rel = "noopener noreferrer";


            // Mostrar ventana emergente

            modal.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });


    // Función para cerrar modal

    function closeModal() {

        modal.classList.remove("active");

        document.body.style.overflow = "";

    }


    // Cerrar con botón X

    modalClose.addEventListener("click", closeModal);


    // Cerrar al hacer clic fuera del contenido

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {

            closeModal();

        }

    });


    // Cerrar presionando ESC

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeModal();

        }

    });

});

/* =====================================
   4. AJUSTES FINALES Y ACCESIBILIDAD
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       ACCESIBILIDAD DEL MENÚ
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.setAttribute("aria-label", "Abrir o cerrar menú");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-controls", "navMenu");

        function updateMenuAccessibility() {

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        }

        menuToggle.addEventListener("click", updateMenuAccessibility);

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", updateMenuAccessibility);

        });

    }


    /* =====================================
       ACCESIBILIDAD DEL MODAL
    ===================================== */

    const modal = document.getElementById("modal");

    const modalContent = modal
        ? modal.querySelector(".modal-content")
        : null;

    const modalClose = document.getElementById("modalClose");

    if (modal && modalContent && modalClose) {

        modal.setAttribute("role", "dialog");

        modal.setAttribute("aria-modal", "true");

        modal.setAttribute("aria-labelledby", "modalTitle");

        modalClose.setAttribute("aria-label", "Cerrar ventana");

        modalClose.type = "button";


        // Evitar que los clics dentro del contenido
        // se interpreten como clics fuera del modal.

        modalContent.addEventListener("click", function (event) {

            event.stopPropagation();

        });

    }


    /* =====================================
       PROTECCIÓN DE IMÁGENES
    ===================================== */

    const images = document.querySelectorAll("img");

    images.forEach(function (img) {

        img.addEventListener("error", function () {

            img.classList.add("image-error");

        });

        img.addEventListener("load", function () {

            img.classList.remove("image-error");

        });

    });


    /* =====================================
       SEGURIDAD EN ENLACES EXTERNOS
    ===================================== */

    const externalLinks = document.querySelectorAll(
        'a[target="_blank"]'
    );

    externalLinks.forEach(function (link) {

        link.rel = "noopener noreferrer";

    });

});
