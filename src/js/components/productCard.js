import { USD_TO_XAF } from '../config/categories.js';

function setProductImage(container, product) {
    const showFallback = () => {
        const fallback = document.createElement('span');
        fallback.className = 'product-media-fallback';
        fallback.textContent = 'Image indisponible';
        container.replaceChildren(fallback);
    };

    if (!product.thumbnail) {
        showFallback();
        return;
    }

    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', showFallback, { once: true });
    image.src = product.thumbnail;
    container.replaceChildren(image);
}

export function createCard(product, templateId = 'product-card') {
    const template = document.querySelector(`#${templateId}`);
    if (!template) {
        throw new Error(`Template not found: ${templateId}`);
    }
    const card = template.content.cloneNode(true);
    const title = product.title ?? 'Produit sans nom';

    card.querySelector('.product-category').textContent = product.category ?? '';
    card.querySelector('.product-title a').textContent = title;
    card.querySelector('.product-price').textContent = Number.isFinite(product.price)
        ? `${Math.round(product.price * USD_TO_XAF).toLocaleString('fr-FR')} FCFA`
        : 'Prix indisponible';
    card.querySelector('.product-favorite')
        .setAttribute('aria-label', `Ajouter ${title} aux favoris`);

    const badge = card.querySelector('.product-badge');
    if (product.discountPercentage >= 10) {
        badge.textContent = `-${Math.round(product.discountPercentage)} %`;
    } else {
        badge.remove();
    }

    setProductImage(card.querySelector('.product-media-link'), product);
    return card;
}