const themeStorageKey = "faustin-unfolded-theme";
const rootElement = document.documentElement;
let currentTheme = "dark";

try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);

    if (savedTheme === "light" || savedTheme === "dark") {
        currentTheme = savedTheme;
    }
} catch (error) {
    console.warn("The saved theme preference could not be read.", error);
}

rootElement.dataset.theme = currentTheme;

const navigation = document.querySelector(".nav-container");
const toggleButton = document.querySelector(".toggletbn");

if (navigation) {
    const themeToggle = document.createElement("button");
    const themeIcon = document.createElement("i");

    themeToggle.type = "button";
    themeToggle.className = "theme-toggle";
    themeIcon.setAttribute("aria-hidden", "true");
    themeToggle.append(themeIcon);

    const updateThemeToggle = () => {
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
        themeToggle.title = `Switch to ${nextTheme} theme`;
        themeIcon.className = currentTheme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    };

    updateThemeToggle();
    navigation.insertBefore(themeToggle, toggleButton);

    themeToggle.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        rootElement.dataset.theme = currentTheme;
        updateThemeToggle();

        try {
            window.localStorage.setItem(themeStorageKey, currentTheme);
        } catch (error) {
            console.warn("The theme preference could not be saved.", error);
        }
    });
}

if (navigation && toggleButton) {
    const closeNavigation = () => {
        navigation.classList.remove("is-open");
        toggleButton.setAttribute("aria-expanded", "false");
    };

    toggleButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        toggleButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });
}

const revealElements = document.querySelectorAll("[data-fr-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const heroRoleText = document.querySelector(".hero-role-text");

if (heroRoleText) {
    const roles = [
        "Entrepreneurial Leadership Graduate",
        "Wildlife Conservation Enthusiast",
        "Research & Community Engagement"
    ];

    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let isDeleting = true;
    let typingTimer;

    const showAllRoles = () => {
        window.clearTimeout(typingTimer);
        heroRoleText.textContent = roles.join(" | ");
    };

    const typeRole = () => {
        const role = roles[roleIndex];
        heroRoleText.textContent = role.slice(0, characterIndex);

        if (!isDeleting && characterIndex === role.length) {
            isDeleting = true;
            typingTimer = window.setTimeout(typeRole, 1400);
            return;
        }

        if (isDeleting && characterIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

        characterIndex += isDeleting ? -1 : 1;
        typingTimer = window.setTimeout(typeRole, isDeleting ? 35 : 65);
    };

    if (prefersReducedMotion.matches) {
        showAllRoles();
    } else {
        typingTimer = window.setTimeout(typeRole, 1400);
    }

    prefersReducedMotion.addEventListener("change", (event) => {
        if (event.matches) {
            showAllRoles();
        } else {
            roleIndex = 0;
            characterIndex = 0;
            isDeleting = false;
            typingTimer = window.setTimeout(typeRole, 65);
        }
    });
}

if (revealElements.length && "IntersectionObserver" in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fr-is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.documentElement.classList.add("fr-reveal-enabled");
    revealElements.forEach((element) => revealObserver.observe(element));
}
