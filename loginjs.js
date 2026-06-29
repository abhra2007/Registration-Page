// ==============================
// EventX Authentication JS
// Part 1
// ==============================

// Form Elements
const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");

const loginBtn = document.querySelector("#loginBtn");
const registerBtn = document.querySelector("#registerBtn");


// Switch Forms
if (loginBtn && registerBtn) {

    loginBtn.addEventListener("click", () => {

        loginForm.classList.add("active");
        registerForm.classList.remove("active");

        loginBtn.classList.add("active-btn");
        registerBtn.classList.remove("active-btn");

    });

    registerBtn.addEventListener("click", () => {

        registerForm.classList.add("active");
        loginForm.classList.remove("active");

        registerBtn.classList.add("active-btn");
        loginBtn.classList.remove("active-btn");

    });

}


// Password Show / Hide
const passwordIcons = document.querySelectorAll(".toggle-password");

passwordIcons.forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        }

    });

});