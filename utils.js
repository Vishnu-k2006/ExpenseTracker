// js/utils.js

// Format amount into Indian currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}

// Format date
function formatDate(date) {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// Get today's date in YYYY-MM-DD format
function getTodayDate() {
    const today = new Date();
    const offset = today.getTimezoneOffset();

    return new Date(today.getTime() - offset * 60000)
        .toISOString()
        .split("T")[0];
}

// Validate email address
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Validate password
function validatePassword(password) {
    return password.length >= 8;
}

// Show message
function showMessage(elementId, message, type = "success") {
    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = "block";
}

// Hide message
function hideMessage(elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = "";
        element.style.display = "none";
    }
}

// Escape HTML to prevent injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Get data from local storage
function getStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch (error) {
        console.error("Storage reading error:", error);
        return null;
    }
}

// Save data to local storage
function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Remove data from local storage
function removeStorage(key) {
    localStorage.removeItem(key);
}

// Check whether user is logged in
function isLoggedIn() {
    return Boolean(localStorage.getItem("token"));
}

// Redirect user
function redirectTo(page) {
    window.location.href = page;
}

// Debounce function
function debounce(callback, delay = 300) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

// Calculate total amount
function calculateTotal(items) {
    return items.reduce(
        (total, item) => total + Number(item.amount || 0),
        0
    );
}

// Get current month and year
function getCurrentMonthYear() {
    return new Date().toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
    });
}

// Show loading indicator
function showLoading(elementId, message = "Loading...") {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = message;
    }
}

// Hide loading indicator
function hideLoading(elementId) {
    const element = document.getElementById(elementId);

    if (element) {
        element.textContent = "";
    }
}