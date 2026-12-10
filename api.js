// Centralised API layer.
// Confirm request/response field names with Person B before integration.

const Api = (() => {
    const base = (window.APP_CONFIG.API_BASE_URL || "").replace(/\/$/, "");

    const token = () => localStorage.getItem(APP_CONFIG.TOKEN_KEY);

    async function request(path, options = {}) {
        const headers = {
            "Content-Type": "application/json",
            ...(options.headers || {})
        };

        if (APP_CONFIG.AUTH_MODE === "bearer" && token()) {
            headers.Authorization = `Bearer ${token()}`;
        }

        const response = await fetch(`${base}${path}`, {
            ...options,
            headers,
            credentials: APP_CONFIG.AUTH_MODE === "cookie"
                ? "include"
                : "same-origin"
        });

        const raw = await response.text();

        let data = null;

        try {
            data = raw ? JSON.parse(raw) : null;
        } catch {
            data = raw;
        }

        if (!response.ok) {
            const message =
                data && (data.message || data.error)
                    ? (data.message || data.error)
                    : `Request failed (${response.status})`;

            throw new Error(message);
        }

        return data;
    }

    return {
        register: body =>
            request("/api/auth/register", {
                method: "POST",
                body: JSON.stringify(body)
            }),

        login: body =>
            request("/api/auth/login", {
                method: "POST",
                body: JSON.stringify(body)
            }),

        logout: () =>
            request("/api/auth/logout", {
                method: "POST"
            }),

        profile: () =>
            request("/api/users/profile"),

        updateProfile: body =>
            request("/api/users/profile", {
                method: "PUT",
                body: JSON.stringify(body)
            }),

        transactions: params =>
            request(
                `/api/transactions${
                    params ? `?${new URLSearchParams(params)}` : ""
                }`
            ),

        createTransaction: body =>
            request("/api/transactions", {
                method: "POST",
                body: JSON.stringify(body)
            }),

        updateTransaction: (id, body) =>
            request(`/api/transactions/${encodeURIComponent(id)}`, {
                method: "PUT",
                body: JSON.stringify(body)
            }),

        deleteTransaction: id =>
            request(`/api/transactions/${encodeURIComponent(id)}`, {
                method: "DELETE"
            }),

        summary: () =>
            request("/api/dashboard/summary"),

        monthly: () =>
            request("/api/dashboard/monthly")
    };
})();