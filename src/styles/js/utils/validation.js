export function validateEmail(value) {
    if (typeof value !== "string") {
        return { valid: false, message: "Saisissez une adresse e-mail" };
    }

    const trimmedValue = value.trim();

    if (trimmedValue.length === 0) {
        return { valid: false, message: "Ne laissez pas le champ vide" };
    }

    if (trimmedValue.length > 254) {
        return { valid: false, message: "L'adresse ne doit pas dépasser 254 caractères" };
    }

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(trimmedValue)) {
        return { valid: false, message: "Saisissez une adresse au format nom@domaine.com" };
    }

    return { valid: true, message: "Adresse valide" };
}