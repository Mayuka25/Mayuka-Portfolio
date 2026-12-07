/* =========================================================
   MAYUKA M | PERSONAL PORTFOLIO
   Main JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================================
       PAGE LOADER
    ===================================================== */

    const pageLoader = document.querySelector(".page-loader");

    function hideLoader() {
        pageLoader?.classList.add("loaded");
    }

    window.addEventListener("load", hideLoader, { once: true });

    if (document.readyState === "complete") {
        hideLoader();
    } else {
        setTimeout(hideLoader, 2500);
    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    document.querySelectorAll(".current-year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            if (
                !menuToggle.contains(event.target) &&
                !navLinks.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    /* =====================================================
       DARK / LIGHT THEME
    ===================================================== */

    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = document.querySelector(".theme-icon");

    const savedTheme = localStorage.getItem("portfolio-theme");

    document.body.classList.toggle(
        "light-theme",
        savedTheme === "light"
    );

    function updateThemeIcon() {

        const isLight = document.body.classList.contains("light-theme");

        if (themeIcon) {
            themeIcon.textContent = isLight ? "☾" : "☀";
        }

        themeToggle?.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

    }

    updateThemeIcon();

    themeToggle?.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const currentTheme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeIcon();

    });


    /* =====================================================
       TYPING ANIMATION
    ===================================================== */

    const typedText = document.querySelector(".typed-text");

    if (typedText && !prefersReducedMotion) {

        const words = [
            "Electronics & Technology",
            "Engineering Concepts",
            "Creative Projects",
            "Continuous Learning"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (deleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            typedText.textContent = currentWord.substring(
                0,
                characterIndex
            );

            let delay = deleting ? 35 : 65;

            if (!deleting && characterIndex === currentWord.length) {

                deleting = true;
                delay = 1300;

            } else if (deleting && characterIndex === 0) {

                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 350;

            }

            setTimeout(typeEffect, delay);

        }

        typeEffect();

    }


    /* =====================================================
       PROJECT FILTER
    ===================================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(item => {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            projectCards.forEach(card => {

                const category = card.dataset.category;

                const shouldShow =
                    selectedFilter === "all" ||
                    selectedFilter === category;

                card.classList.toggle("hidden", !shouldShow);

            });

            const visibleCount = [...projectCards].filter(card => {
                return !card.classList.contains("hidden");
            }).length;

            const countElement = document.querySelector(
                ".project-count span"
            );

            if (countElement) {
                countElement.textContent = visibleCount;
            }

        });

    });


    /* =====================================================
       CONTACT FORM
    ===================================================== */

    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const name = document.querySelector("#name")?.value.trim();
            const email = document.querySelector("#email")?.value.trim();
            const subject = document.querySelector("#subject")?.value.trim();
            const message = document.querySelector("#message")?.value.trim();

            const formStatus = document.querySelector(
                "#form-status, .form-status"
            );

            if (!name || !email || !subject || !message) {

                if (formStatus) {
                    formStatus.textContent = "Please fill in all fields.";
                }

                return;
            }

            const recipient = "mayukamani25@gmail.com";

            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            const gmailURL =
                `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}` +
                `&su=${emailSubject}&body=${emailBody}`;

            if (formStatus) {
                formStatus.textContent =
                    "Opening Gmail to send your message...";
            }

            window.open(
                gmailURL,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            backToTop.classList.toggle(
                "visible",
                window.scrollY > 400
            );

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });

    }


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .focus-card, .featured-card, .project-card, " +
        ".skill-category, .interest-card, .timeline-item, " +
        ".contact-item, .contact-card"
    );

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");
            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================================
       CURSOR GLOW
    ===================================================== */

    const cursorGlow = document.querySelector(".cursor-glow");

    if (
        cursorGlow &&
        window.matchMedia("(pointer: fine)").matches &&
        !prefersReducedMotion
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;

        document.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

        });

        function animateGlow() {

            glowX += (mouseX - glowX) * 0.12;
            glowY += (mouseY - glowY) * 0.12;

            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;

            requestAnimationFrame(animateGlow);

        }

        animateGlow();

    }


    /* =====================================================
       PARTICLE BACKGROUND
    ===================================================== */

    const canvas = document.querySelector("#particle-canvas");

    if (canvas && !prefersReducedMotion) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let animationFrame;

            let width = window.innerWidth;
            let height = window.innerHeight;

            const connectionDistance = 120;

            function getParticleCount() {

                return Math.min(
                    65,
                    Math.max(
                        20,
                        Math.floor((width * height) / 18000)
                    )
                );

            }

            function resizeCanvas() {

                width = window.innerWidth;
                height = window.innerHeight;

                const pixelRatio = Math.min(
                    window.devicePixelRatio || 1,
                    2
                );

                canvas.width = width * pixelRatio;
                canvas.height = height * pixelRatio;

                canvas.style.width = `${width}px`;
                canvas.style.height = `${height}px`;

                ctx.setTransform(
                    pixelRatio,
                    0,
                    0,
                    pixelRatio,
                    0,
                    0
                );

            }


            class Particle {

                constructor() {

                    this.x = Math.random() * width;
                    this.y = Math.random() * height;

                    this.size = Math.random() * 1.7 + 0.5;

                    this.speedX = (Math.random() - 0.5) * 0.4;
                    this.speedY = (Math.random() - 0.5) * 0.4;

                    this.opacity = Math.random() * 0.5 + 0.2;

                }

                update() {

                    this.x += this.speedX;
                    this.y += this.speedY;

                    if (this.x < 0 || this.x > width) {
                        this.speedX *= -1;
                    }

                    if (this.y < 0 || this.y > height) {
                        this.speedY *= -1;
                    }

                }

                draw() {

                    ctx.beginPath();

                    ctx.arc(
                        this.x,
                        this.y,
                        this.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(139, 255, 156, ${this.opacity})`;

                    ctx.fill();

                }

            }


            function createParticles() {

                particles = [];

                const particleCount = getParticleCount();

                for (let i = 0; i < particleCount; i++) {
                    particles.push(new Particle());
                }

            }


            function connectParticles() {

                for (let i = 0; i < particles.length; i++) {

                    for (let j = i + 1; j < particles.length; j++) {

                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;

                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < connectionDistance) {

                            const opacity =
                                0.15 * (1 - distance / connectionDistance);

                            ctx.beginPath();

                            ctx.moveTo(
                                particles[i].x,
                                particles[i].y
                            );

                            ctx.lineTo(
                                particles[j].x,
                                particles[j].y
                            );

                            ctx.strokeStyle =
                                `rgba(139, 255, 156, ${opacity})`;

                            ctx.lineWidth = 0.6;
                            ctx.stroke();

                        }

                    }

                }

            }


            function animateParticles() {

                ctx.clearRect(0, 0, width, height);

                particles.forEach(particle => {

                    particle.update();
                    particle.draw();

                });

                connectParticles();

                animationFrame = requestAnimationFrame(
                    animateParticles
                );

            }


            function handleResize() {

                cancelAnimationFrame(animationFrame);

                resizeCanvas();
                createParticles();

                animateParticles();

            }


            resizeCanvas();
            createParticles();
            animateParticles();

            window.addEventListener("resize", handleResize, {
                passive: true
            });

        }

    }

});