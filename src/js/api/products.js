import { CATEGORIES } from "../config/categories.js";

async function getProducts(url) {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });

    if(!res.ok) {
        throw new Error(`Erreur HTTP ${res.status}`)
    }

    const { products } = await res.json();

    return products ?? [];
}

export async function getProductsByGroup(group) {
    if (!Object.hasOwn(CATEGORIES, group)) return [];

    const results = await Promise.allSettled(
        CATEGORIES[group].map(slug => getProducts(`https://dummyjson.com/products/category/${slug}`))
    );
    const succes = results.filter(r => r.status === 'fulfilled');

    if (succes.length === 0) {
        throw new Error('Impossible de charger les produits');
    }
    return succes.flatMap(r => r.value);
}