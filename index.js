document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MENU BURGER (RESPONSIVE)
    // ==========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        // Empêche le défilement de l'arrière-plan quand le menu est ouvert
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
    };

    hamburger.addEventListener('click', toggleMenu);

    // Fermeture du menu lors du clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });


    // ==========================================================================
    // DEFILEMENT FLUIDE (SMOOTH SCROLL) ET LIEN ACTIF
    // ==========================================================================
    const sections = document.querySelectorAll('section[id]');

    const scrollActive = () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100; // Ajustement lié à la hauteur du header fixe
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
    // VALIDATION DU FORMULAIRE DE CONTACT
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    // Fonction de validation Regex pour l'email
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Validation d'un champ individuel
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

    // Écoute des changements à la saisie pour retirer l'état invalide en temps réel
    contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                if (input.type === 'email' && !isValidEmail(input.value.trim())) return;
                input.parentElement.classList.remove('invalid');
            }
        });
    });

    // Soumission du formulaire
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        const inputs = contactForm.querySelectorAll('input, textarea');
        let isFormValid = true;

        // Validation globale de tous les champs
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Affichage du message de succès
            formStatus.textContent = "Message envoyé avec succès ! (Simulation)";
            formStatus.style.color = "var(--success-color)";
            
            // Réinitialisation du formulaire
            contactForm.reset();

            // Efface le message après 5 secondes
            setTimeout(() => {
                formStatus.textContent = "";
            }, 5000);
        } else {
            formStatus.textContent = "Veuillez remplir correctement tous les champs.";
            formStatus.style.color = "var(--error-color)";
        }
    });
});