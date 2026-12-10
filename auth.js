// SpendWise Authentication
// Handles user registration, login and logout.

document.addEventListener("DOMContentLoaded", () => {

    // LOGIN
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const email = document.getElementById("email")?.value.trim();
            const password = document.getElementById("password")?.value;

            const message = document.getElementById("form-message");
            const submitButton = loginForm.querySelector(
                'button[type="submit"]'
            );

            if (!email || !password) {
                showMessage(message, "Please enter email and password.", true);
                return;
            }

            try {
                submitButton.disabled = true;
                submitButton.textContent = "Logging in...";

                const response = await Api.login({
                    email,
                    password
                });

                saveSession(response);

                showMessage(message, "Login successful!");

                setTimeout(() => {
                    location.href = "dashboard.html";
                }, 500);

            } catch (error) {
                showMessage(
                    message,
                    error.message || "Login failed. Please try again.",
                    true
                );

            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Log in";
            }
        });
    }


    // REGISTRATION
    const registerForm = document.getElementById("register-form");

    if (registerForm) {
        registerForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            const fullName =
                document.getElementById("fullName")?.value.trim();

            const username =
                document.getElementById("username")?.value.trim();

            const email =
                document.getElementById("email")?.value.trim();

            const password =
                document.getElementById("password")?.value;

            const confirmPassword =
                document.getElementById("confirmPassword")?.value;

            const message = document.getElementById("form-message");

            const submitButton = registerForm.querySelector(
                'button[type="submit"]'
            );

            if (!fullName || !email || !password) {
                showMessage(
                    message,
                    "Please fill in all required fields.",
                    true
                );
                return;
            }

            if (password.length < 8) {
                showMessage(
                    message,
                    "Password must contain at least 8 characters.",
                    true
                );
                return;
            }

            if (confirmPassword !== undefined &&
                password !== confirmPassword) {

                showMessage(
                    message,
                    "Passwords do not match.",
                    true
                );
                return;
            }

            try {
                submitButton.disabled = true;
                submitButton.textContent = "Creating account...";

                const response = await Api.register({
                    fullName,
                    username,
                    email,
                    password
                });

                // Some APIs return a token immediately after registration.
                if (
                    response?.token ||
                    response?.accessToken ||
                    response?.access_token
                ) {
                    saveSession(response);
                    location.href = "dashboard.html";
                } else {
                    showMessage(
                        message,
                        "Account created successfully! Please log in."
                    );

                    setTimeout(() => {
                        location.href = "login.html";
                    }, 1200);
                }

            } catch (error) {
                showMessage(
                    message,
                    error.message || "Registration failed.",
                    true
                );

            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Create account";
            }
        });
    }


    // SHOW / HIDE PASSWORD
    document.querySelectorAll(".show-password").forEach(button => {
        button.addEventListener("click", () => {

            const input = button.parentElement.querySelector("input");

            if (!input) return;

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }
        });
    });


    // LOGOUT
    document.querySelectorAll("[data-logout]").forEach(button => {
        button.addEventListener("click", async () => {

            button.disabled = true;

            try {
                await Api.logout();
            } catch (error) {
                console.error("Logout API error:", error);
            } finally {
                localStorage.removeItem(APP_CONFIG.TOKEN_KEY);
                localStorage.removeItem(APP_CONFIG.USER_KEY);

                location.href = "login.html";
            }
        });
    });

});