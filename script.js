/* =========================================
   APMAH TECH — JAVASCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. MENU MOBILE

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");
                menuToggle.textContent = "☰";

            });

        });

    }


    // 2. HEADER AU DÉFILEMENT

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);

    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    // 3. ANIMATIONS

    const animatedElements = document.querySelectorAll(
        ".service-card, .expertise-content, .expertise-image, .about-content, .about-image, .video-card, .quote-content, .quote-form-container"
    );

    if ("IntersectionObserver" in window) {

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

    } else {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // 4. RETOUR EN HAUT

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            backToTop.classList.toggle("show", window.scrollY > 400);

        });

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // 5. FORMULAIRE DE DEVIS

    const quoteForm = document.querySelector("#quote-form");

    if (quoteForm) {

        quoteForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }

            const formData = new FormData(quoteForm);

            const name = formData.get("name");
            const phone = formData.get("phone");
            const email = formData.get("email");
            const service = formData.get("service");
            const message = formData.get("message");

            const emailBody =
                "Nouvelle demande de devis APMAH TECH\n\n" +
                "Nom : " + name + "\n" +
                "Téléphone : " + phone + "\n" +
                "Email : " + email + "\n" +
                "Service : " + service + "\n\n" +
                "Description du projet :\n" + message;

            const mailtoLink =
                "mailto:ahouannoup@gmail.com" +
                "?subject=" + encodeURIComponent("Nouvelle demande de devis") +
                "&body=" + encodeURIComponent(emailBody);

            window.location.href = mailtoLink;

        });

    }


    // 6. CONTRÔLE DES VIDÉOS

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


    // 7. ANNÉE AUTOMATIQUE

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // 8. NAVIGATION ACTIVE

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".navigation a[href^='#']");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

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

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink();

});
