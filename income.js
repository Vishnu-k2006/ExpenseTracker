// js/income.js

document.addEventListener("DOMContentLoaded", () => {
    loadIncome();

    const incomeForm = document.getElementById("income-form");

    if (incomeForm) {
        incomeForm.addEventListener("submit", handleAddIncome);
    }
});

// Load all income records
async function loadIncome() {
    const container = document.getElementById("income-list");

    try {
        if (container) {
            container.innerHTML = "<p>Loading income records...</p>";
        }

        const response = await API.get("/api/transactions");

        const transactions = Array.isArray(response)
            ? response
            : response.transactions || response.data || [];

        const incomeRecords = transactions.filter(
            transaction =>
                String(transaction.type).toLowerCase() === "income"
        );

        displayIncome(incomeRecords);

    } catch (error) {
        console.error("Error loading income:", error);

        if (container) {
            container.innerHTML =
                "<p class='error-message'>Unable to load income records.</p>";
        }
    }
}

// Display income records
function displayIncome(records) {
    const container = document.getElementById("income-list");

    if (!container) return;

    if (!records.length) {
        container.innerHTML = "<p>No income records found. Add your first income!</p>";
        return;
    }

    container.innerHTML = records.map(record => `
        <div class="transaction-item">
            <div class="transaction-info">
                <h4>${escapeHTML(record.title || record.description || "Income")}</h4>
                <p>${escapeHTML(record.category || "Other")}</p>
                <small>${escapeHTML(record.date || "")}</small>
            </div>

            <div class="transaction-actions">
                <strong class="income">
                    +${formatCurrency(record.amount)}
                </strong>

                <button onclick="editIncome('${escapeHTML(record.id)}')">
                    Edit
                </button>

                <button onclick="deleteIncome('${escapeHTML(record.id)}')">
                    Delete
                </button>
            </div>
        </div>
    `).join("");
}

// Add new income
async function handleAddIncome(event) {
    event.preventDefault();

    const title = document.getElementById("income-title")?.value.trim();
    const amount = Number(document.getElementById("income-amount")?.value);
    const category = document.getElementById("income-category")?.value;
    const date = document.getElementById("income-date")?.value;

    if (!title || !amount || amount <= 0 || !category || !date) {
        alert("Please enter valid income details.");
        return;
    }

    const income = {
        title,
        amount,
        category,
        date,
        type: "income"
    };

    try {
        await API.post("/api/transactions", income);

        alert("Income added successfully!");

        document.getElementById("income-form").reset();

        loadIncome();

    } catch (error) {
        console.error("Error adding income:", error);
        alert("Unable to add income. Please try again.");
    }
}

// Edit income
async function editIncome(id) {
    const newTitle = prompt("Enter updated income title:");

    if (!newTitle || !newTitle.trim()) return;

    try {
        await API.put(`/api/transactions/${encodeURIComponent(id)}`, {
            title: newTitle.trim()
        });

        alert("Income updated successfully!");
        loadIncome();

    } catch (error) {
        console.error("Error updating income:", error);
        alert("Unable to update income.");
    }
}

// Delete income
async function deleteIncome(id) {
    const confirmed = confirm("Are you sure you want to delete this income record?");

    if (!confirmed) return;

    try {
        await API.delete(`/api/transactions/${encodeURIComponent(id)}`);

        alert("Income deleted successfully!");
        loadIncome();

    } catch (error) {
        console.error("Error deleting income:", error);
        alert("Unable to delete income.");
    }
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount) || 0);
}

// Escape HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}