export function showError(element, result) {
    if (!element) return;
    element.textContent = result.valid ? "" : result.message;
}