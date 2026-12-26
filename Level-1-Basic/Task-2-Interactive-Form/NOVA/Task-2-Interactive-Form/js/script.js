
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registrationForm");
    const successPanel = document.getElementById("successPanel");
    const successMessage = document.getElementById("successMessage");
    const formStatus = document.getElementById("formStatus");

    const togglePassword = document.getElementById("togglePassword");
    const createAnother = document.getElementById("createAnother");
    const strengthBar = document.getElementById("strengthBar");

    // Make sure all required HTML elements exist.
    if (
        !form ||
        !successPanel ||
        !successMessage ||
        !formStatus ||
        !togglePassword ||
        !createAnother ||
        !strengthBar
    ) {
        console.error("Required form element is missing. Check your HTML IDs.");
        return;
    }

    const fields = {
        fullName: {
            input: document.getElementById("fullName"),
            error: document.getElementById("nameError"),
            validate(value) {
                const name = value.trim();

                if (!name) return "Please enter your full name.";
                if (name.length < 2) return "Name must contain at least 2 characters.";
                if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(name)) {
                    return "Please enter a valid name.";
                }

                return "";
            }
        },

        email: {
            input: document.getElementById("email"),
            error: document.getElementById("emailError"),
            validate(value) {
                const email = value.trim();

                if (!email) return "Please enter your email.";
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
                    return "Please enter a valid email address.";
                }

                return "";
            }
        },

        phone: {
            input: document.getElementById("phone"),
            error: document.getElementById("phoneError"),
            validate(value) {
                const phone = value.trim();

                if (!phone) return "Please enter your phone number.";
                if (!/^[+\d\s()-]+$/.test(phone)) {
                    return "Please enter a valid phone number.";
                }

                const digits = phone.replace(/\D/g, "").length;

                if (digits < 10 || digits > 15) {
                    return "Phone number must contain 10 to 15 digits.";
                }

                return "";
            }
        },

        password: {
            input: document.getElementById("password"),
            error: document.getElementById("passwordError"),
            validate(value) {
                if (!value) return "Please create a password.";
                if (value.length < 8) return "Password needs at least 8 characters.";
                if (!/[A-Z]/.test(value)) return "Add an uppercase letter.";
                if (!/[a-z]/.test(value)) return "Add a lowercase letter.";
                if (!/\d/.test(value)) return "Add a number.";
                if (!/[^A-Za-z0-9]/.test(value)) return "Add a special character.";

                return "";
            }
        }
    };

    // Check that all input and error elements exist.
    for (const field of Object.values(fields)) {
        if (!field.input || !field.error) {
            console.error("A form input or error element is missing.");
            return;
        }
    }

    // Initial state: show form, hide success panel.
    form.classList.remove("is-hidden");
    form.removeAttribute("hidden");

    successPanel.classList.add("is-hidden");
    successPanel.setAttribute("hidden", "");


    // VALIDATE ONE FIELD
    function validateField(key) {

        const field = fields[key];
        const message = field.validate(field.input.value);
        const group = field.input.closest(".field");

        field.error.textContent = message;

        group.classList.toggle("invalid", Boolean(message));

        group.classList.toggle(
            "valid",
            !message && field.input.value.length > 0
        );

        field.input.setAttribute(
            "aria-invalid",
            message ? "true" : "false"
        );

        return message === "";
    }


    // PASSWORD STRENGTH
    function updatePasswordStrength() {

        const password = fields.password.input.value;

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        strengthBar.style.width = `${score * 20}%`;

        if (!password) {
            strengthBar.style.background = "#d8dde7";
        } else if (score <= 2) {
            strengthBar.style.background = "#e46b75";
        } else if (score <= 4) {
            strengthBar.style.background = "#e5b34d";
        } else {
            strengthBar.style.background = "#39b990";
        }
    }


    // REAL-TIME VALIDATION
    Object.entries(fields).forEach(([key, field]) => {

        field.input.addEventListener("input", () => {

            validateField(key);

            if (key === "password") {
                updatePasswordStrength();
            }

            formStatus.textContent = "";
        });

        field.input.addEventListener("focus", () => {
            field.input.closest(".field").classList.add("focused");
        });

        field.input.addEventListener("blur", () => {

            field.input.closest(".field").classList.remove("focused");

            validateField(key);
        });
    });


    // SHOW / HIDE PASSWORD
    togglePassword.addEventListener("click", () => {

        const password = fields.password.input;

        const show = password.type === "password";

        password.type = show ? "text" : "password";

        togglePassword.textContent = show ? "Hide" : "Show";

        togglePassword.setAttribute(
            "aria-label",
            show ? "Hide password" : "Show password"
        );

        togglePassword.setAttribute(
            "aria-pressed",
            String(show)
        );
    });


    // SUBMIT FORM
    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const results = Object.keys(fields).map(validateField);

        const isValid = results.every(Boolean);

        if (!isValid) {

            formStatus.textContent =
                "Please correct the highlighted fields.";

            form.querySelector('[aria-invalid="true"]')?.focus();

            return;
        }

        const firstName = fields.fullName.input.value
            .trim()
            .split(/\s+/)[0];

        successMessage.textContent =
            `Thanks, ${firstName}! All fields passed validation. ` +
            "This demo does not send or store your details.";

        // HIDE FORM
        form.classList.add("is-hidden");
        form.setAttribute("hidden", "");

        // SHOW SUCCESS PANEL
        successPanel.classList.remove("is-hidden");
        successPanel.removeAttribute("hidden");

        successPanel.focus();
    });


    // CREATE ANOTHER ACCOUNT
    createAnother.addEventListener("click", () => {

        // Reset form fields.
        form.reset();

        // Clear error messages.
        Object.values(fields).forEach(({ input, error }) => {

            error.textContent = "";

            input.removeAttribute("aria-invalid");

            input.closest(".field").classList.remove(
                "valid",
                "invalid",
                "focused"
            );
        });

        // Reset general status.
        formStatus.textContent = "";

        // Reset password visibility.
        fields.password.input.type = "password";

        togglePassword.textContent = "Show";

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

        togglePassword.setAttribute(
            "aria-pressed",
            "false"
        );

        // Reset password strength.
        strengthBar.style.width = "0%";
        strengthBar.style.background = "#d8dde7";


        // IMPORTANT: SHOW FORM AGAIN.
        form.classList.remove("is-hidden");
        form.removeAttribute("hidden");

        // HIDE SUCCESS PANEL.
        successPanel.classList.add("is-hidden");
        successPanel.setAttribute("hidden", "");

        // Focus first field.
        fields.fullName.input.focus();

    });

});


