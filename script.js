document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const moreMenuBtn = document.getElementById("moreMenuBtn");
    const moreDropdown = document.getElementById("moreDropdown");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinksList = document.getElementById("navLinks");

    // Sticky header shadow on scroll
    const handleScroll = () => {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Mobile hamburger menu toggle
    const closeMobileMenu = () => {
        if (!hamburgerBtn || !navLinksList) return;
        navLinksList.classList.remove("mobile-open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
        hamburgerBtn.innerHTML = "&#9776;";
    };

    if (hamburgerBtn && navLinksList) {
        hamburgerBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = navLinksList.classList.toggle("mobile-open");
            hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
            hamburgerBtn.innerHTML = isOpen ? "&times;" : "&#9776;";
        });

        navLinksList.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });
    }

    // Three-dots dropdown toggle
    const closeMoreMenu = () => {
        if (!moreMenuBtn || !moreDropdown) return;
        moreDropdown.classList.remove("open");
        moreMenuBtn.setAttribute("aria-expanded", "false");
    };

    if (moreMenuBtn && moreDropdown) {
        moreMenuBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = moreDropdown.classList.toggle("open");
            moreMenuBtn.setAttribute("aria-expanded", String(isOpen));
        });

        moreDropdown.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMoreMenu);
        });
    }

    // Close menus on outside click or Escape
    document.addEventListener("click", (event) => {
        if (moreDropdown && moreMenuBtn && !moreDropdown.contains(event.target) && !moreMenuBtn.contains(event.target)) {
            closeMoreMenu();
        }
        if (navLinksList && hamburgerBtn && !navLinksList.contains(event.target) && !hamburgerBtn.contains(event.target)) {
            closeMobileMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMoreMenu();
            closeMobileMenu();
        }
    });

    // Active section link highlight
    const sections = document.querySelectorAll("section[id]");
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"], .more-dropdown a[href^="#"]');

    if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navAnchors.forEach((anchor) => {
                        anchor.classList.toggle("active-link", anchor.getAttribute("href") === `#${id}`);
                    });
                });
            },
            { rootMargin: "-35% 0px -55% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
    }

    // Scroll reveal animations
    const revealTargets = document.querySelectorAll(
        ".section-heading, .about-content, .skill-card, .project-card, .backend-highlight, .education-card, .contact-section > *"
    );

    revealTargets.forEach((el) => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealTargets.forEach((el) => revealObserver.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add("active"));
    }
});