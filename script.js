HEAD

/* =========================================
   APMAH TECH — JAVASCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MENU DE NAVIGATION MOBILE
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =====================================
    // 2. HEADER DYNAMIQUE AU DÉFILEMENT
    // =====================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // =====================================
    // 3. ANIMATION DES ÉLÉMENTS
    // =====================================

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

        }, {
            threshold: 0.15
        });

        animatedElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 4. BOUTON RETOUR EN HAUT
    // =====================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =====================================
    // 5. FORMULAIRE DE DEVIS
    // =====================================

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
            ;

            const mailtoLink =
                "mailto:ahouannoup@gmail.com" +
                "?subject=" + encodeURIComponent("Nouvelle demande de devis") +
                "&body=" + encodeURIComponent(emailBody);

            window.location.href = mailtoLink;

        });
    }


    // =====================================
    // 6. CONTRÔLE DES VIDÉOS
    // =====================================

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


    // =====================================
    // 7. ANNÉE AUTOMATIQUE DU FOOTER
    // =====================================

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 8. NAVIGATION ACTIVE
    // =====================================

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

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();

}); 


/* =========================================
   APMAH TECH — JAVASCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MENU DE NAVIGATION MOBILE
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =====================================
    // 2. HEADER DYNAMIQUE AU DÉFILEMENT
    // =====================================

    const header = document.querySelector(".header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // =====================================
    // 3. ANIMATION DES ÉLÉMENTS
    // =====================================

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

        }, {
            threshold: 0.15
        });

        animatedElements.forEach(element => {
            element.classList.add("reveal");
            observer.observe(element);
        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 4. BOUTON RETOUR EN HAUT
    // =====================================

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });
    }


    // =====================================
    // 5. FORMULAIRE DE DEVIS
    // =====================================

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
            ;

            const mailtoLink =
                "mailto:ahouannoup@gmail.com" +
                "?subject=" + encodeURIComponent("Nouvelle demande de devis") +
                "&body=" + encodeURIComponent(emailBody);

            window.location.href = mailtoLink;

        });
    }


    // =====================================
    // 6. CONTRÔLE DES VIDÉOS
    // =====================================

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


    // =====================================
    // 7. ANNÉE AUTOMATIQUE DU FOOTER
    // =====================================

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =====================================
    // 8. NAVIGATION ACTIVE
    // =====================================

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

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();

}); 

// MENU MOBILE APMAH TECH
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (!menuToggle || !navigation) {
        console.error("Bouton ou navigation introuvable.");
        return;
    }

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const isOpen = navigation.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Fermer le menu après avoir cliqué sur un lien
    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navigation.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

});
