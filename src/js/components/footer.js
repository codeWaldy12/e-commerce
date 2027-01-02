const template = `
    <div class="footer-top">
      <div class="footer-brand">
        <a href="index.html" class="footer-logo">Boutik</a>
        <p class="footer-text">Boutique fictive créée pour s'entraîner au développement web. Aucun produit n'est réellement vendu.</p>
      </div>

      <nav class="footer-nav" aria-labelledby="footer-boutique">
        <p id="footer-boutique" class="footer-nav-title">Boutique</p>
        <ul>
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
        </ul>
      </nav>

      <nav class="footer-nav" aria-labelledby="footer-aide">
        <p id="footer-aide" class="footer-nav-title">Aide</p>
        <ul>
          <li>
              <a href="#">Livraison</a>
          </li>
          <li>
              <a href="#">Retours</a>
          </li>
          <li>
              <a href="#">Contact</a>
          </li>
          <li>
              <a href="#">Questions fréquentes</a>
          </li>
        </ul>
      </nav>

      <nav class="footer-nav" aria-labelledby="footer-compte">
        <p id="footer-compte" class="footer-nav-title">Mon compte</p>
        <ul>
          <li>
              <a href="login.html">Connexion</a>
          </li>
          <li>
              <a href="#">Mes commandes</a>
          </li>
          <li>
              <a href="#">Mes favoris</a>
          </li>
        </ul>
      </nav>
    </div>
    <p class="footer-copyright">&copy; 2026 Boutik</p>
`;

const minimalTemplate = `
    <p class="footer-copyright text-center md:border-t-0 md:pt-0">&copy; 2026 Boutik</p>
`;

export function renderFooter({ minimal = false } = {}) {
    const footer = document.querySelector('[data-component="footer"]');
    if (!footer) return;

    if (minimal) {
        footer.classList.add('md:py-6');
        footer.innerHTML = minimalTemplate;
        return;
    }

    footer.innerHTML = template;
}
