// Update this value to the URL where Person B runs the backend.
// Example: http://localhost:5000
// Keep empty when frontend and API share an origin.

window.APP_CONFIG = {
    API_BASE_URL: "http://localhost:5000",

    // "bearer" stores a token returned by login.
    // "cookie" uses secure HttpOnly cookies.
    AUTH_MODE: "bearer",

    TOKEN_KEY: "spendwise_token",
    USER_KEY: "spendwise_user"
};