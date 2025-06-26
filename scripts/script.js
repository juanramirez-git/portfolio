// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');
    const progressBars = document.querySelectorAll('.progreso');
    const contactForm = document.getElementById('formulario-contacto');
    const proyectoCards = document.querySelectorAll('.proyecto-card');
    const sections = document.querySelectorAll('.section');

    // Cambiar estilo de navbar al hacer scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        animateProgressBars();
        fadeInSections();
    });

    // Menú hamburguesa
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animar barras de progreso visibles
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= window.innerHeight &&
            rect.bottom >= 0
        );
    }

    function animateProgressBars() {
        progressBars.forEach(bar => {
            if (isElementInViewport(bar)) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }
        });
    }

    animateProgressBars(); // al cargar

    // Formulario contacto
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;

            alert(`Gracias ${nombre} por tu mensaje. Te contactaremos pronto en ${email}.`);
            contactForm.reset();
        });
    }

    // Animación de hover en tarjetas
    proyectoCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
            card.style.transition = 'transform 0.3s ease';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Fade-in en secciones
    function fadeInSections() {
        sections.forEach(section => {
            if (isElementInViewport(section) && !section.classList.contains('visible')) {
                section.classList.add('visible');
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }

    sections.forEach(section => {
        if (section.id !== 'inicio') {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
    });

    fadeInSections(); // al cargar
});

// ------------------- POPUPS --------------------
const demoPopupPomodoro = document.getElementById('demoPopupPomodoro');
const btnDemoPomodoro = document.getElementById('btn-demo-pomodoro');

const demoPopupNasapp = document.getElementById('demoPopupNasapp');
const btnDemoNasapp = document.getElementById('btn-demo-nasapp');

function abrirPopup(popup) {
    if (popup) {
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function cerrarPopup(popup) {
    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

if (btnDemoPomodoro) {
    btnDemoPomodoro.addEventListener('click', () => abrirPopup(demoPopupPomodoro));
}
if (btnDemoNasapp) {
    btnDemoNasapp.addEventListener('click', () => abrirPopup(demoPopupNasapp));
}

document.querySelectorAll('.popup .close-popup').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const popup = e.target.closest('.popup');
        cerrarPopup(popup);
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup') && e.target.classList.contains('active')) {
        cerrarPopup(e.target);
    }
});
