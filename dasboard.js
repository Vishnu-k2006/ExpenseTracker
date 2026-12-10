// js/dashboard.js

document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();
});

async function loadDashboard() {
    try {
        showDashboardLoading();

        const [summary, monthly, transactions] = await Promise.all([
            API.get("/api/dashboard/summary"),
            API.get("/api/dashboard/monthly"),
            API.get("/api/transactions")
        ]);

        updateSummary(summary);
        updateMonthlyChart(monthly);
        displayRecentTransactions(transactions);

    } catch (error) {
        console.error("Dashboard loading error:", error);
        showDashboardError("Unable to load dashboard data. Please try again.");
    }
}

// Display loading message
function showDashboardLoading() {
    const container = document.getElementById("recent-transactions");

    if (container) {
        container.innerHTML = "<p>Loading transactions...</p>";
    }
}

// Update dashboard summary cards
function updateSummary(data) {
    const totalBalance = document.getElementById("total-balance");
    const totalIncome = document.getElementById("total-income");
    const totalExpense = document.getElementById("total-expense");

    if (totalBalance) {
        totalBalance.textContent = formatCurrency(data.balance ?? data.totalBalance ?? 0);
    }

    if (totalIncome) {
        totalIncome.textContent = formatCurrency(data.income ?? data.totalIncome ?? 0);
    }

    if (totalExpense) {
        totalExpense.textContent = formatCurrency(data.expense ?? data.totalExpense ?? 0);
    }
}

// Display monthly income and expense chart
function updateMonthlyChart(data) {
    const canvas = document.getElementById("monthly-chart");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    const months = data.months || [];
    const income = data.income || [];
    const expenses = data.expenses || [];

    if (window.monthlyChart instanceof Chart) {
        window.monthlyChart.destroy();
    }

    window.monthlyChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: months,
            datasets: [
                {
                    label: "Income",
                    data: income,
                    backgroundColor: "#22c55e",
                    borderRadius: 6
                },
                {
                    label: "Expenses",
                    data: expenses,
                    backgroundColor: "#ef4444",
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "top"
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: value => "₹" + value
                    }
                }
            }
        }
    });
}

// Display recent transactions
function displayRecentTransactions(data) {
    const container = document.getElementById("recent-transactions");

    if (!container) {
        return;
    }

    const transactions = Array.isArray(data)
        ? data
        : data.transactions || data.data || [];

    if (transactions.length === 0) {
        container.innerHTML = "<p>No transactions found.</p>";
        return;
    }

    container.innerHTML = transactions.slice(0, 5).map(transaction => {
        const type = String(transaction.type || "expense").toLowerCase();
        const isIncome = type === "income";

        return `
            <div class="transaction-item">
                <div class="transaction-info">
                    <h4>${escapeHTML(transaction.title || transaction.description || "Transaction")}</h4>
                    <p>${escapeHTML(transaction.category || "Other")}</p>
                </div>

                <div class="transaction-amount ${isIncome ? "income" : "expense"}">
                    ${isIncome ? "+" : "-"}${formatCurrency(transaction.amount)}
                </div>
            </div>
        `;
    }).join("");
}

// Format amount as Indian currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}

// Prevent HTML injection in transaction details
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Display dashboard error
function showDashboardError(message) {
    const container = document.getElementById("recent-transactions");

    if (container) {
        container.innerHTML = `<p class="error-message">${escapeHTML(message)}</p>`;
    }
}

// Refresh dashboard
function refreshDashboard() {
    loadDashboard();
}