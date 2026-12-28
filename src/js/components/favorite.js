import { BUTTON_SELECTOR } from "../config/settings.js";

function handleClick(e) {
    const button = e.target.closest?.(BUTTON_SELECTOR);
    if (!button || !e.currentTarget.contains(button)) return;

    const isFavorite = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!isFavorite));
}

export function initFavorites(container) {
    if (!(container instanceof Element)) {
        console.warn('initFavorites : conteneur introuvable ou invalide.', container);
        return () => {};
    }

    container.addEventListener('click', handleClick);
    return () => container.removeEventListener('click', handleClick);
}