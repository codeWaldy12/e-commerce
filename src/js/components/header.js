const template = `
    <div class="flex gap-3.5 items-center">
        <button class="btn-hamburger lg:hidden" type="button" aria-label="ouvrir le menu" aria-expanded="false" aria-controls="navbar">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
                <path fill="currentColor" fill-rule="evenodd" d="M0 3.75A.75.75 0 0 1 .75 3h14.5a.75.75 0 0 1 0 1.5H.75A.75.75 0 0 1 0 3.75M0 8a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H.75A.75.75 0 0 1 0 8m.75 3.5a.75.75 0 0 0 0 1.5h14.5a.75.75 0 0 0 0-1.5z" clip-rule="evenodd"/>
            </svg>
        </button>
        <a href="index.html" class="font-display font-bold text-ink text-2xl">Boutik</a>
    </div>
    <nav class="navbar" id="navbar" aria-label="navigation principale">
        <ul class="navbar-list">
            <li>
                <a href="#">Femme</a>
            </li>
            <li>
                <a href="#">Homme</a>
            </li>
            <li>
                <a href="#">Accessoires</a>
            </li>
            <li>
                <a href="#">Nouveautés</a>
            </li>
            <li class="md:hidden">
                <a href="login.html">Mon compte</a>
            </li>
        </ul>
    </nav>
    <div class="header-actions">
        <form role="search" class="header-search">
            <label for="search-input" class="search-toggle">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="m19.6 21l-6.3-6.3q-.75.6-1.725.95T9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l6.3 6.3zM9.5 14q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/>
                </svg>
            </label>
            <input type="search" name="q" aria-label="Rechercher un article" placeholder="Rechercher un article" id="search-input">
        </form>
        <div class="header-user">
            <div class="header-account">
                <a href="login.html" aria-label="Mon compte">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M9.175 10.825Q8 9.65 8 8t1.175-2.825T12 4t2.825 1.175T16 8t-1.175 2.825T12 12t-2.825-1.175M4 20v-2.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2V20z"/>
                    </svg>
                </a>
            </div>
            <div class="header-basket">
                <a href="#" aria-label="Mon panier">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M5.525 21q-.675 0-1.2-.413T3.6 19.525l-2.55-9.25Q.925 9.8 1.213 9.4T2 9h4.75l4.4-6.55q.125-.2.35-.325T11.975 2t.475.125t.35.325L17.2 9H22q.5 0 .788.4t.162.875l-2.55 9.25q-.2.65-.725 1.063t-1.2.412zm7.888-4.587Q14 15.825 14 15t-.587-1.412T12 13t-1.412.588T10 15t.588 1.413T12 17t1.413-.587M9.174 9H14.8l-2.825-4.2z"/>
                    </svg>
                    <span class="header-badge">4</span>
                </a>
            </div>
        </div>
    </div>
`;

const minimalTemplate = `
    <a href="index.html" class="font-display font-bold text-ink text-2xl">Boutik</a>
`;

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

export function renderHeader({ minimal = false } = {}) {
    const header = document.querySelector('[data-component="header"]');
    if (!header) return;

    if (minimal) {
        header.classList.add('justify-center');
        header.innerHTML = minimalTemplate;
        return;
    }

    header.innerHTML = template;
    initMenu();
}
