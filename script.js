/* =========================================
   APMAH TECH — JAVASCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const MOBILE_BREAKPOINT = 768;
    const QUOTE_EMAIL = "ahouannoup@gmail.com";


    // 1. MENU MOBILE

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    function setMenu(open) {

        if (!menuToggle || !navigation) return;

        navigation.classList.toggle("active", open);

        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute(
            "aria-label",
            open ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.textContent = open ? "✕" : "☰";

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            setMenu(!navigation.classList.contains("active"));
        });

        // Fermeture quand on choisit une rubrique
        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => setMenu(false));
        });

        // Fermeture avec la touche Échap
        document.addEventListener("keydown", event => {

            if (event.key === "Escape" && navigation.classList.contains("active")) {
                setMenu(false);
                menuToggle.focus();
            }

        });

        // Fermeture au clic en dehors du menu
        document.addEventListener("click", event => {

            if (
                navigation.classList.contains("active") &&
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                setMenu(false);
            }

        });

        // Remise à zéro si l'écran passe en mode ordinateur
        window.addEventListener("resize", () => {

            if (
                window.innerWidth > MOBILE_BREAKPOINT &&
                navigation.classList.contains("active")
            ) {
                setMenu(false);
            }

        });

    }


    // 2. ANIMATIONS D'APPARITION

    const animatedElements = document.querySelectorAll(
        ".service-card, .expertise-content, .expertise-image, .about-content, .about-image, .video-card, .quote-content, .quote-form-container"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {

        const observer = new IntersectionObserver((entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observerInstance.unobserve(entry.target);

                }

            });

        }, { threshold: 0.15 });

        animatedElements.forEach(element => {

            element.classList.add("reveal");
            observer.observe(element);

        });

    }
    // Sans IntersectionObserver ou avec « réduire les animations » :
    // aucun élément n'est masqué, tout reste visible.


    // 2 bis. CHIFFRES CLÉS (compteur animé quand la bande apparaît)

    const counters = document.querySelectorAll(".stat-number[data-target]");

    function showCounter(element, value) {
        element.textContent = value + (element.dataset.suffix || "");
    }

    if ("IntersectionObserver" in window && !reduceMotion && counters.length) {

        // Les valeurs finales restent dans le HTML : sans JavaScript, tout s'affiche.
        counters.forEach(element => showCounter(element, 0));

        const counterObserver = new IntersectionObserver((entries, observerInstance) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const element = entry.target;
                const target = Number(element.dataset.target);
                const duration = 1400;
                const start = performance.now();

                function step(now) {

                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);

                    showCounter(element, Math.round(target * eased));

                    if (progress < 1) {
                        window.requestAnimationFrame(step);
                    }

                }

                window.requestAnimationFrame(step);
                observerInstance.unobserve(element);

            });

        }, { threshold: 0.6 });

        counters.forEach(element => counterObserver.observe(element));

    }


    // 3. ÉVÉNEMENTS DE DÉFILEMENT (un seul écouteur, limité à 1 fois par image)

    const header = document.querySelector(".header");
    const backToTop = document.querySelector(".back-to-top");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navigation a[href^='#']");

    function updateOnScroll() {

        const scrollY = window.scrollY;

        // En-tête
        if (header) {
            header.classList.toggle("scrolled", scrollY > 50);
        }

        // Bouton « retour en haut » (s'il existe dans la page)
        if (backToTop) {
            backToTop.classList.toggle("show", scrollY > 400);
        }

        // Lien actif dans la navigation
        let currentSection = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;

            if (scrollY >= top && scrollY < top + section.offsetHeight) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    }

    let scrollTicking = false;

    window.addEventListener("scroll", () => {

        if (scrollTicking) return;

        scrollTicking = true;

        window.requestAnimationFrame(() => {
            updateOnScroll();
            scrollTicking = false;
        });

    }, { passive: true });

    updateOnScroll();

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

    }


    // 4. FORMULAIRE DE DEVIS (ouvre l'application e-mail avec le message prérempli)

    const quoteForm = document.querySelector("#quote-form");

    if (quoteForm) {

        quoteForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }

            const formData = new FormData(quoteForm);
            const field = key => String(formData.get(key) || "").trim();

            const emailBody =
                "Nouvelle demande de devis APMAH TECH\n\n" +
                "Nom : " + field("name") + "\n" +
                "Téléphone : " + field("phone") + "\n" +
                "Email : " + field("email") + "\n" +
                "Service : " + field("service") + "\n\n" +
                "Description du projet :\n" + field("message");

            const mailtoLink =
                "mailto:" + QUOTE_EMAIL +
                "?subject=" + encodeURIComponent("Nouvelle demande de devis") +
                "&body=" + encodeURIComponent(emailBody);

            window.location.href = mailtoLink;

        });

    }


    // 5. CONTRÔLE DES VIDÉOS (une seule vidéo à la fois)

    const videos = document.querySelectorAll("video");

    videos.forEach(video => {

        video.addEventListener("play", () => {

            videos.forEach(otherVideo => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        });

    });


    // 6. ANNÉE AUTOMATIQUE

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
