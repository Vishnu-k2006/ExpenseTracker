// js/expenses.js

document.addEventListener("DOMContentLoaded", () => {
    loadExpenses();

    const expenseForm = document.getElementById("expense-form");

    if (expenseForm) {
        expenseForm.addEventListener("submit", handleAddExpense);
    }
});

// Load all expenses
async function loadExpenses() {
    const container = document.getElementById("expenses-list");

    try {
        if (container) {
            container.innerHTML = "<p>Loading expenses...</p>";
        }

        const response = await API.get("/api/transactions");

        const transactions = Array.isArray(response)
            ? response
            : response.transactions || response.data || [];

        const expenses = transactions.filter(
            transaction => String(transaction.type).toLowerCase() === "expense"
        );

        displayExpenses(expenses);

    } catch (error) {
        console.error("Error loading expenses:", error);

        if (container) {
            container.innerHTML =
                "<p class='error-message'>Unable to load expenses.</p>";
        }
    }
}

// Display expenses
function displayExpenses(expenses) {
    const container = document.getElementById("expenses-list");

    if (!container) return;

    if (!expenses.length) {
        container.innerHTML = "<p>No expenses found. Add your first expense!</p>";
        return;
    }

    container.innerHTML = expenses.map(expense => `
        <div class="transaction-item">
            <div class="transaction-info">
                <h4>${escapeHTML(expense.title || expense.description || "Expense")}</h4>
                <p>${escapeHTML(expense.category || "Other")}</p>
                <small>${escapeHTML(expense.date || "")}</small>
            </div>

            <div class="transaction-actions">
                <strong class="expense">
                    -${formatCurrency(expense.amount)}
                </strong>

                <button onclick="editExpense('${escapeHTML(expense.id)}')">
                    Edit
                </button>

                <button onclick="deleteExpense('${escapeHTML(expense.id)}')">
                    Delete
                </button>
            </div>
        </div>
    `).join("");
}

// Add a new expense
async function handleAddExpense(event) {
    event.preventDefault();

    const title = document.getElementById("expense-title")?.value.trim();
    const amount = Number(document.getElementById("expense-amount")?.value);
    const category = document.getElementById("expense-category")?.value;
    const date = document.getElementById("expense-date")?.value;

    if (!title || !amount || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        title,
        amount,
        category,
        date,
        type: "expense"
    };

    try {
        await API.post("/api/transactions", expense);

        alert("Expense added successfully!");

        document.getElementById("expense-form").reset();

        loadExpenses();

    } catch (error) {
        console.error("Error adding expense:", error);
        alert("Unable to add expense. Please try again.");
    }
}

// Edit an expense
async function editExpense(id) {
    const newTitle = prompt("Enter updated expense title:");

    if (!newTitle || !newTitle.trim()) return;

    try {
        const response = await API.put(`/api/transactions/${encodeURIComponent(id)}`, {
            title: newTitle.trim()
        });

        alert("Expense updated successfully!");
        loadExpenses();

    } catch (error) {
        console.error("Error updating expense:", error);
        alert("Unable to update expense.");
    }
}

// Delete an expense
async function deleteExpense(id) {
    const confirmed = confirm("Are you sure you want to delete this expense?");

    if (!confirmed) return;

    try {
        await API.delete(`/api/transactions/${encodeURIComponent(id)}`);

        alert("Expense deleted successfully!");

        loadExpenses();

    } catch (error) {
        console.error("Error deleting expense:", error);
        alert("Unable to delete expense.");
    }
}

// Currency formatting
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(amount) || 0);
}

// HTML escaping
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}