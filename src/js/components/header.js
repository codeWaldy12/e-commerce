function initMenu() {
    const navbar = document.querySelector(".navbar");
    const btnHamburger = document.querySelector(".btn-hamburger");

    if (!navbar || !btnHamburger) return;

    btnHamburger.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("is-open");
        btnHamburger.setAttribute("aria-expanded", isOpen);
        btnHamburger.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });
}

initMenu();