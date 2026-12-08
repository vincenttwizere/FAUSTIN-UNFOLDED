const navigation = document.querySelector(".nav-container");
const toggleButton = document.querySelector(".toggletbn");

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

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const status = contactForm.querySelector("#contact-form-status");
    const result = contactForm.querySelector("#contact-form-result");
    const copyButton = contactForm.querySelector("#contact-copy-button");
    let preparedMessage = "";

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            status.textContent = "Please complete the required fields.";
            result.hidden = true;
            return;
        }

        const formData = new FormData(contactForm);
        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim();
        const topic = String(formData.get("topic")).trim();
        const message = String(formData.get("message")).trim();

        if (message.length < 20) {
            status.textContent = "Please write at least 20 characters in your message.";
            contactForm.querySelector("#contact-message").focus();
            result.hidden = true;
            return;
        }

        preparedMessage = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
        status.textContent = "";
        result.hidden = false;
        result.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "nearest" });
    });

    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(preparedMessage);
            status.textContent = "Message copied to your clipboard.";
        } catch (error) {
            status.textContent = "Copy was not available. Select the prepared text manually.";
        }
    });
}