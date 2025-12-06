document.addEventListener('DOMContentLoaded', () => {
    // Theme management
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    const logoImg = document.querySelector('.logo-img');
    const body = document.body;

    function toggleTheme() {
        const currentTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', currentTheme);

        // Actualizar íconos de tema
        themeIcon.src = currentTheme === 'dark' ? 'assets/moon.svg' : 'assets/sun.svg';
        themeIcon.alt = currentTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
        themeIcon.onerror = () => {
            themeIcon.src = 'https://via.placeholder.com/24';
            themeIcon.onerror = null;
        };

        // Actualizar logo
        const newLogoSrc = currentTheme === 'dark' ? 'assets/logoo-oscuro.png' : 'assets/logo.png';
        if (logoImg.src !== newLogoSrc) {
            logoImg.src = newLogoSrc;
            logoImg.alt = 'Logo';
            logoImg.onerror = () => {
                logoImg.src = 'https://via.placeholder.com/40';
                logoImg.onerror = null;
            };
        }

        localStorage.setItem('theme', currentTheme);
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    body.setAttribute('data-theme', savedTheme);
    themeIcon.src = savedTheme === 'dark' ? 'assets/moon.svg' : 'assets/sun.svg';
    themeIcon.alt = savedTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
    logoImg.src = savedTheme === 'dark' ? 'assets/logoo-oscuro.png' : 'assets/logo.png';
    logoImg.alt = 'Logo';
    logoImg.onerror = () => {
        logoImg.src = 'https://via.placeholder.com/40';
        logoImg.onerror = null;
    };
    themeToggle.addEventListener('click', toggleTheme);

    // Language management
    const langToggle = document.querySelector('.lang-toggle');
    let currentLang = localStorage.getItem('language') || 'es';

    function toggleLanguage() {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        langToggle.textContent = currentLang.toUpperCase();
        document.querySelectorAll('[data-lang-es]').forEach(element => {
            element.textContent = element.getAttribute(`data-lang-${currentLang}`);
        });
        document.documentElement.lang = currentLang;
        localStorage.setItem('language', currentLang);
    }

    // Load saved language
    langToggle.textContent = currentLang.toUpperCase();
    document.querySelectorAll('[data-lang-es]').forEach(element => {
        element.textContent = element.getAttribute(`data-lang-${currentLang}`);
    });
    document.documentElement.lang = currentLang;
    langToggle.addEventListener('click', toggleLanguage);

    // Smooth scrolling para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navegación activa
    window.addEventListener('scroll', function () {
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Animaciones on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .project-card').forEach(el => {
        observer.observe(el);
    });

    // Manejo del formulario
    function handleSubmit(event) {
        event.preventDefault();
        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);
        try {
            alert(currentLang === 'es' ? '¡Mensaje enviado correctamente! Te responderé pronto.' : 'Message sent successfully! I will respond soon.');
            event.target.reset();
        } catch (error) {
            console.error('Error en el envío del formulario:', error);
            alert(currentLang === 'es' ? 'Hubo un error al enviar el mensaje. Intenta de nuevo.' : 'There was an error sending the message. Please try again.');
        }
    }

    // Efectos adicionales
    setTimeout(() => {
        document.querySelector('.hero').classList.add('fade-in');
    }, 100);
});