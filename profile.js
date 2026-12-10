// js/profile.js

document.addEventListener("DOMContentLoaded", () => {
    loadProfile();

    const profileForm = document.getElementById("profile-form");

    if (profileForm) {
        profileForm.addEventListener("submit", updateProfile);
    }
});

// Load user profile
async function loadProfile() {
    try {
        const response = await API.get("/api/users/profile");

        const user = response.user || response.data || response;

        document.getElementById("profile-name").value =
            user.fullName || "";

        document.getElementById("profile-username").value =
            user.username || "";

        document.getElementById("profile-email").value =
            user.email || "";

        localStorage.setItem("user", JSON.stringify(user));

    } catch (error) {
        console.error("Profile loading error:", error);

        const message = document.getElementById("profile-message");

        if (message) {
            message.textContent = "Unable to load profile information.";
        }
    }
}

// Update user profile
async function updateProfile(event) {
    event.preventDefault();

    const fullName = document.getElementById("profile-name").value.trim();
    const username = document.getElementById("profile-username").value.trim();
    const email = document.getElementById("profile-email").value.trim();

    if (!fullName || !username || !email) {
        showProfileMessage("Please fill in all required fields.", "error");
        return;
    }

    const updatedUser = {
        fullName,
        username,
        email
    };

    try {
        const response = await API.put("/api/users/profile", updatedUser);

        const user = response.user || response.data || updatedUser;

        localStorage.setItem("user", JSON.stringify(user));

        showProfileMessage("Profile updated successfully!", "success");

    } catch (error) {
        console.error("Profile update error:", error);

        showProfileMessage(
            "Unable to update profile. Please try again.",
            "error"
        );
    }
}

// Display status message
function showProfileMessage(message, type) {
    const messageElement = document.getElementById("profile-message");

    if (!messageElement) {
        alert(message);
        return;
    }

    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
}