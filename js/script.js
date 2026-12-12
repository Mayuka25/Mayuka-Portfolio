/* =========================================================
   MAYUKA M | PERSONAL PORTFOLIO
   Complete Main JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ================= CONFIGURATION ================= */

    const CONFIG = {
        email: "mayukamani25@gmail.com",
        typingSpeed: 90,
        deletingSpeed: 50,
        pauseDuration: 1500,
        particleCount: 65
    };

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ================= PAGE LOADER ================= */

    const pageLoader = document.querySelector(".page-loader");

    function hideLoader() {
        if (pageLoader) {
            pageLoader.classList.add("loaded");
        }
    }

    window.addEventListener("load", hideLoader);

    setTimeout(hideLoader, 2500);


    /* ================= CURRENT YEAR ================= */

    const currentYear = document.querySelector("#current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* ================= THEME TOGGLE ================= */

    const themeToggle = document.querySelector(
        "#theme-toggle, .theme-toggle"
    );

    const savedTheme = localStorage.getItem("mayuka-theme");

    function applyTheme(theme) {

        document.body.classList.toggle(
            "light-theme",
            theme === "light"
        );

        document.body.dataset.theme = theme;

        if (themeToggle) {

            themeToggle.innerHTML =
                theme === "light" ? "☾" : "☀";

            themeToggle.setAttribute(
                "aria-label",
                theme === "light"
                    ? "Switch to dark theme"
                    : "Switch to light theme"
            );

            themeToggle.setAttribute(
                "aria-pressed",
                theme === "light" ? "true" : "false"
            );
        }

        localStorage.setItem("mayuka-theme", theme);
    }

    applyTheme(savedTheme || "dark");

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            const isLight = document.body.classList.contains(
                "light-theme"
            );

            applyTheme(isLight ? "dark" : "light");

        });

    }


    /* ================= MOBILE NAVIGATION ================= */

    const menuToggle = document.querySelector(
        "#menu-toggle, .menu-toggle"
    );

    const navigation = document.querySelector(
        "#main-navigation, .nav-links, .main-nav, .main-navigation"
    );

    function closeMenu() {

        if (!menuToggle || !navigation) return;

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuToggle.innerHTML = isOpen ? "✕" : "☰";

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    /* ================= ACTIVE NAVIGATION ================= */

    const navLinks = document.querySelectorAll(".nav-link");

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase() || "index.html";

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (!linkPage) return;

        const normalizedLink = linkPage
            .split("/")
            .pop()
            .toLowerCase();

        if (normalizedLink === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");

            link.removeAttribute("aria-current");

        }

    });


    /* ================= TYPING ANIMATION ================= */

    const typedText = document.querySelector(".typed-text");

    if (typedText && !prefersReducedMotion) {

        const phrases = [
            "Electronics & Communication Engineer",
            "VLSI Enthusiast",
            "Web Developer",
            "Creative Problem Solver"
        ];

        let phraseIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentPhrase = phrases[phraseIndex];

            if (!deleting) {

                typedText.textContent = currentPhrase.substring(
                    0,
                    characterIndex + 1
                );

                characterIndex++;

                if (characterIndex === currentPhrase.length) {

                    deleting = true;

                    setTimeout(typeEffect, CONFIG.pauseDuration);

                    return;

                }

                setTimeout(typeEffect, CONFIG.typingSpeed);

            } else {

                typedText.textContent = currentPhrase.substring(
                    0,
                    characterIndex - 1
                );

                characterIndex--;

                if (characterIndex === 0) {

                    deleting = false;

                    phraseIndex =
                        (phraseIndex + 1) % phrases.length;

                    setTimeout(typeEffect, 400);

                    return;

                }

                setTimeout(typeEffect, CONFIG.deletingSpeed);

            }

        }

        typeEffect();

    }


    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(
        ".reveal, .focus-card, .project-card, .featured-card, " +
        ".skill-category, .interest-card, .timeline-item, " +
        ".fact-item, .contact-item"
    );

    if ("IntersectionObserver" in window && !prefersReducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("active");

        });

    }


    /* ================= BACK TO TOP ================= */

    const backToTop = document.querySelector(
        ".back-to-top"
    );

    function updateBackToTop() {

        if (!backToTop) return;

        if (window.scrollY > 400) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });

    }


    /* ================= PROJECT FILTERING ================= */

    const filterButtons = document.querySelectorAll(
        ".filter-btn"
    );

    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = (
                button.dataset.filter || "all"
            ).toLowerCase();

            filterButtons.forEach(filter => {

                filter.classList.remove("active");

                filter.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            projectCards.forEach(card => {

                const category = (
                    card.dataset.category || "all"
                ).toLowerCase();

                const matches =
                    selectedFilter === "all" ||
                    category === selectedFilter;

                card.classList.toggle("hidden", !matches);

            });

            updateProjectCount();

        });

    });

    function updateProjectCount() {

        const projectCount = document.querySelector(
            ".project-count"
        );

        if (!projectCount) return;

        const visibleProjects = document.querySelectorAll(
            ".project-card:not(.hidden)"
        ).length;

        projectCount.textContent =
            `${visibleProjects} project${visibleProjects !== 1 ? "s" : ""} displayed`;

    }

    updateProjectCount();


    /* ================= CURSOR GLOW ================= */

    const cursorGlow = document.querySelector(
        ".cursor-glow"
    );

    if (cursorGlow && !prefersReducedMotion) {

        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;

        window.addEventListener("mousemove", event => {

            mouseX = event.clientX;
            mouseY = event.clientY;

        }, { passive: true });

        function animateGlow() {

            glowX += (mouseX - glowX) * 0.12;

            glowY += (mouseY - glowY) * 0.12;

            cursorGlow.style.left = `${glowX}px`;

            cursorGlow.style.top = `${glowY}px`;

            requestAnimationFrame(animateGlow);

        }

        animateGlow();

    }


    /* ================= PARTICLE BACKGROUND ================= */

    const canvas = document.querySelector(
        "#particle-canvas"
    );

    if (
        canvas &&
        canvas.getContext &&
        !prefersReducedMotion
    ) {

        const ctx = canvas.getContext("2d");

        let particles = [];

        let animationFrame;

        let canvasWidth = 0;
        let canvasHeight = 0;

        const mouse = {
            x: null,
            y: null,
            radius: 120
        };

        function resizeCanvas() {

            const pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvasWidth = window.innerWidth;

            canvasHeight = window.innerHeight;

            canvas.width = canvasWidth * pixelRatio;

            canvas.height = canvasHeight * pixelRatio;

            canvas.style.width = `${canvasWidth}px`;

            canvas.style.height = `${canvasHeight}px`;

            ctx.setTransform(
                pixelRatio,
                0,
                0,
                pixelRatio,
                0,
                0
            );

            createParticles();

        }

        function createParticles() {

            particles = [];

            const count = Math.min(
                CONFIG.particleCount,
                Math.floor(
                    (canvasWidth * canvasHeight) / 18000
                )
            );

            for (let i = 0; i < count; i++) {

                particles.push({

                    x: Math.random() * canvasWidth,

                    y: Math.random() * canvasHeight,

                    size: Math.random() * 2 + 0.5,

                    speedX: (Math.random() - 0.5) * 0.5,

                    speedY: (Math.random() - 0.5) * 0.5,

                    opacity: Math.random() * 0.5 + 0.2

                });

            }

        }

        function drawParticles() {

            ctx.clearRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );

            const particleColor = getComputedStyle(
                document.body
            ).getPropertyValue("--primary-light").trim() || "#4ade80";

            particles.forEach((particle, index) => {

                particle.x += particle.speedX;

                particle.y += particle.speedY;

                if (particle.x < 0 || particle.x > canvasWidth) {
                    particle.speedX *= -1;
                }

                if (particle.y < 0 || particle.y > canvasHeight) {
                    particle.speedY *= -1;
                }

                if (mouse.x !== null && mouse.y !== null) {

                    const dx = particle.x - mouse.x;

                    const dy = particle.y - mouse.y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < mouse.radius && distance > 0) {

                        const force = (mouse.radius - distance) / mouse.radius;

                        particle.x += (dx / distance) * force * 1.5;

                        particle.y += (dy / distance) * force * 1.5;

                    }

                }

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = particleColor;

                ctx.globalAlpha = particle.opacity;

                ctx.fill();

                ctx.globalAlpha = 1;

                for (
                    let j = index + 1;
                    j < particles.length;
                    j++
                ) {

                    const other = particles[j];

                    const dx = particle.x - other.x;

                    const dy = particle.y - other.y;

                    const distance = Math.sqrt(
                        dx * dx + dy * dy
                    );

                    if (distance < 110) {

                        ctx.beginPath();

                        ctx.moveTo(particle.x, particle.y);

                        ctx.lineTo(other.x, other.y);

                        ctx.strokeStyle = particleColor;

                        ctx.globalAlpha =
                            (1 - distance / 110) * 0.18;

                        ctx.lineWidth = 0.6;

                        ctx.stroke();

                        ctx.globalAlpha = 1;

                    }

                }

            });

        }

        function animateParticles() {

            drawParticles();

            animationFrame = requestAnimationFrame(
                animateParticles
            );

        }

        window.addEventListener(
            "resize",
            resizeCanvas,
            { passive: true }
        );

        window.addEventListener("mousemove", event => {

            mouse.x = event.clientX;

            mouse.y = event.clientY;

        }, { passive: true });

        window.addEventListener("mouseout", event => {

            if (!event.relatedTarget) {

                mouse.x = null;

                mouse.y = null;

            }

        });

        resizeCanvas();

        animateParticles();

        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {

                cancelAnimationFrame(animationFrame);

            } else {

                animateParticles();

            }

        });

    }


    /* ================= CONTACT FORM ================= */

    const contactForm = document.querySelector(
        "#contact-form, .contact-form"
    );

    const formStatus = document.querySelector(
        "#form-status, .form-status"
    );

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }

            const formData = new FormData(contactForm);

            const name = (
                formData.get("name") ||
                formData.get("fullName") ||
                ""
            ).trim();

            const email = (
                formData.get("email") || ""
            ).trim();

            const subject = (
                formData.get("subject") ||
                "Portfolio Contact Message"
            ).trim();

            const message = (
                formData.get("message") || ""
            ).trim();

            if (!name || !email || !message) {

                if (formStatus) {

                    formStatus.textContent =
                        "Please fill in all required fields.";

                }

                return;

            }

            if (formStatus) {

                formStatus.textContent =
                    "Opening your email application...";

            }

            const emailSubject = encodeURIComponent(
                `${subject} - ${name}`
            );

            const emailBody = encodeURIComponent(
                `Hello Mayuka,\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`
            );

            const mailtoLink =
                `mailto:${CONFIG.email}` +
                `?subject=${emailSubject}` +
                `&body=${emailBody}`;

            window.location.href = mailtoLink;

        });

    }


    /* ================= EXTERNAL LINKS ================= */

    document.querySelectorAll(
        'a[target="_blank"]'
    ).forEach(link => {

        link.setAttribute("rel", "noopener noreferrer");

    });


    /* ================= IMAGE LOADING ================= */

    document.querySelectorAll("img").forEach(img => {

        img.loading = img.loading || "lazy";

        img.addEventListener("error", () => {

            img.classList.add("image-error");

        });

    });


    /* ================= SMOOTH ANCHOR SCROLL ================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

    });


    /* ================= INITIALIZATION ================= */

    console.log(
        "%c MAYUKA M | PORTFOLIO LOADED SUCCESSFULLY ",
        "background:#15803d;color:white;padding:10px;font-weight:bold;border-radius:5px;"
    );

});