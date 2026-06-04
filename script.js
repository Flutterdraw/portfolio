document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MENU BURGER RESPONSIVE (AVEC BLOCAGE DU SCROLL EFFECT)
    // ==========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // ==========================================================================
    // SUIVI DU DEFILEMENT (AJOUTE LA CLASSE ACTIVE SUR LES LIENS)
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');

    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Décalage pour le menu flottant bubble
            const sectionId = current.getAttribute('id');
            const targetNavLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (targetNavLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    targetNavLink.classList.add('active');
                } else {
                    targetNavLink.classList.remove('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollActive);

    // ==========================================================================
    // VALIDATION MIGNONNE DU FORMULAIRE
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validateField = (inputElement) => {
        const formGroup = inputElement.parentElement;
        let isValid = true;

        if (inputElement.type === 'email') {
            if (!isValidEmail(inputElement.value.trim())) {
                isValid = false;
            }
        } else {
            if (inputElement.value.trim() === '') {
                isValid = false;
            }
        }

        if (!isValid) {
            formGroup.classList.add('invalid');
        } else {
            formGroup.classList.remove('invalid');
        }

        return isValid;
    };

    // Nettoyage de l'état d'erreur à la saisie
    contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                if (input.type === 'email' && !isValidEmail(input.value.trim())) return;
                input.parentElement.classList.remove('invalid');
            }
        });
    });

    // Envoi du formulaire
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = contactForm.querySelectorAll('input, textarea');
        let isFormValid = true;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            formStatus.textContent = "Lettre envoyée avec succès ! ✨ 🍰";
            formStatus.style.color = "var(--text-color)";
            
            contactForm.reset();

            setTimeout(() => {
                formStatus.textContent = "";
            }, 5000);
        } else {
            formStatus.textContent = "Oups ! Regarde les petites erreurs au-dessus... 🐾";
            formStatus.style.color = "#ec8ba0";
        }
    });
});