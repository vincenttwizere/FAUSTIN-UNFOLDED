const navigation = document.querySelector(".nav-container");
const toggleButton = document.querySelector(".toggletbn");

if (navigation && toggleButton) {
    const navigationLinks = navigation.querySelectorAll("a");

    const closeNavigation = () => {
        navigation.classList.remove("is-open");
        toggleButton.setAttribute("aria-expanded", "false");
    };

    toggleButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("is-open");
        toggleButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeNavigation();
        }
    });
}