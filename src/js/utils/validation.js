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

export function validatePassword(value) {
    if (typeof value !== "string") {
        return { valid: false, message: "Saisissez un mot de passe" };
    }

    if (value.length === 0) {
        return { valid: false, message: "Ne laissez pas le champ vide" };
    }

    if (value.length > 30) {
        return { valid: false, message: "Le mot de passe ne doit pas dépasser 30 caractères" };
    }

    if (value.length < 8) {
        return { valid: false, message: "Le mot de passe doit contenir au moins 8 caractères" };
    }

    return { valid: true, message: "Mot de passe valide" };
}

export function validateLoginPassword(value) {
    if(value.length === 0) {
        return {valid: false, message: "Ne laissez pas le champ vide"};
    }

    return {valid: true, message: ""};
}