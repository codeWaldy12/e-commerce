import { getProductsByGroup } from '../api/products.js';
import { createCard } from '../components/productCard.js';
import { CARD_PREVIEW_LIMIT } from '../config/settings.js';
import { initFavorites } from '../components/favorite.js';
import { renderHeader } from '../components/header.js';
import { renderFooter } from '../components/footer.js';

renderHeader();
renderFooter();

async function renderProducts(group) {
    const list = document.querySelector('#product-list');
    const status = document.querySelector('#product-status');
    if (!list || !status) return;

    status.textContent = 'Chargement des produits…';

    try {
        const products = await getProductsByGroup(group);

        if (products.length === 0) {
            status.textContent = 'Aucun produit pour le moment.';
            return;
        }

        const cards = products
            .slice(0, CARD_PREVIEW_LIMIT)
            .map(product => createCard(product));

        list.replaceChildren(...cards);
        status.textContent = '';
    } catch (error) {
        console.error(error);
        status.textContent = 'Impossible de charger les produits. Réessayez plus tard.';
    }
}

renderProducts('homme');
initFavorites(document.querySelector('#product-list'));