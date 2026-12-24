import  {validateEmail, validatePassword} from '../utils/validation.js';
import  {showError} from '../utils/form.js';

const formSignUp = document.querySelector("#form-sign-up");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");

if (formSignUp && emailInput && passwordInput) {
    formSignUp.addEventListener("submit", e => {
        e.preventDefault();

        const emailResult = validateEmail(emailInput.value);
        const passwordResult = validatePassword(passwordInput.value);

        showError(emailError, emailResult);
        showError(passwordError, passwordResult);

        if (!emailResult.valid) {
            emailInput.focus();
        } else if (!passwordResult.valid) {
            passwordInput.focus();
        } 
    });
}