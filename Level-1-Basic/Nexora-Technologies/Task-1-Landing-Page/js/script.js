document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("js-ready");

    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const year = document.getElementById("year");

    if (year) year.textContent = new Date().getFullYear();

    // Mobile navigation
    const closeMenu = () => {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        const icon = menuToggle.querySelector("i");
        if (icon) icon.className = "fa-solid fa-bars";
    };

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("show");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
            const icon = menuToggle.querySelector("i");
            if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        });

        navItems.forEach(link => link.addEventListener("click", closeMenu));
        document.addEventListener("click", event => {
            if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });
    }

    // Header and back-to-top state
    const handleScroll = () => {
        const scrollY = window.scrollY;
        if (header) header.classList.toggle("scrolled", scrollY > 25);
        if (backToTop) backToTop.classList.toggle("visible", scrollY > 450);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Highlight the section currently in view
    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navItems.forEach(link => {
                    const active = link.getAttribute("href") === `#${entry.target.id}`;
                    link.classList.toggle("active", active);
                });
            });
        }, { rootMargin: "-35% 0px -55% 0px" });
        sections.forEach(section => sectionObserver.observe(section));

        // Reveal elements as they enter the viewport
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
    } else {
        document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
    }

    // Front-end demo form validation (no backend/email delivery connected)
    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            formStatus.textContent = "";
            formStatus.classList.remove("error");

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const message = document.getElementById("message");
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || name.value.trim().length < 2) {
                formStatus.textContent = "Please enter your name (at least 2 characters).";
                formStatus.classList.add("error");
                name?.focus();
                return;
            }
            if (!email || !emailPattern.test(email.value.trim())) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.classList.add("error");
                email?.focus();
                return;
            }
            if (!message || message.value.trim().length < 10) {
                formStatus.textContent = "Please enter a message with at least 10 characters.";
                formStatus.classList.add("error");
                message?.focus();
                return;
            }

            formStatus.textContent = "Thank you! Your details passed validation. This demo form is not connected to an email service yet.";
            contactForm.reset();
        });
    }
});
