// js/reports.js

document.addEventListener("DOMContentLoaded", () => {
    loadReports();

    const filterButton = document.getElementById("filter-report");

    if (filterButton) {
        filterButton.addEventListener("click", loadReports);
    }
});

let categoryChart = null;
let monthlyReportChart = null;

// Load report data
async function loadReports() {
    try {
        const response = await API.get("/api/transactions");

        const transactions = Array.isArray(response)
            ? response
            : response.transactions || response.data || [];

        const startDate = document.getElementById("start-date")?.value;
        const endDate = document.getElementById("end-date")?.value;

        const filteredTransactions = transactions.filter(transaction => {
            const date = transaction.date?.slice(0, 10);

            if (startDate && date < startDate) return false;
            if (endDate && date > endDate) return false;

            return true;
        });

        const income = filteredTransactions.filter(
            item => String(item.type).toLowerCase() === "income"
        );

        const expenses = filteredTransactions.filter(
            item => String(item.type).toLowerCase() === "expense"
        );

        const totalIncome = income.reduce(
            (sum, item) => sum + Number(item.amount || 0), 0
        );

        const totalExpenses = expenses.reduce(
            (sum, item) => sum + Number(item.amount || 0), 0
        );

        updateReportSummary(totalIncome, totalExpenses);
        createCategoryChart(expenses);
        createMonthlyChart(filteredTransactions);

    } catch (error) {
        console.error("Report loading error:", error);

        const message = document.getElementById("report-message");

        if (message) {
            message.textContent = "Unable to load reports. Please try again.";
        }
    }
}

// Update report summary
function updateReportSummary(income, expenses) {
    const totalIncome = document.getElementById("report-income");
    const totalExpenses = document.getElementById("report-expenses");
    const savings = document.getElementById("report-savings");

    if (totalIncome) {
        totalIncome.textContent = formatCurrency(income);
    }

    if (totalExpenses) {
        totalExpenses.textContent = formatCurrency(expenses);
    }

    if (savings) {
        savings.textContent = formatCurrency(income - expenses);
    }
}

// Category-wise expense chart
function createCategoryChart(expenses) {
    const canvas = document.getElementById("category-chart");

    if (!canvas || typeof Chart === "undefined") return;

    const categoryTotals = {};

    expenses.forEach(item => {
        const category = item.category || "Other";

        categoryTotals[category] =
            (categoryTotals[category] || 0) + Number(item.amount || 0);
    });

    if (categoryChart) {
        categoryChart.destroy();
    }

    categoryChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{
                data: Object.values(categoryTotals),
                backgroundColor: [
                    "#6366f1",
                    "#22c55e",
                    "#f97316",
                    "#ef4444",
                    "#06b6d4",
                    "#a855f7",
                    "#eab308"
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

// Monthly income and expense chart
function createMonthlyChart(transactions) {
    const canvas = document.getElementById("monthly-report-chart");

    if (!canvas || typeof Chart === "undefined") return;

    const monthlyData = {};

    transactions.forEach(item => {
        if (!item.date) return;

        const date = new Date(item.date);

        if (Number.isNaN(date.getTime())) return;

        const month = date.toLocaleDateString("en-IN", {
            month: "short",
            year: "numeric"
        });

        if (!monthlyData[month]) {
            monthlyData[month] = {
                income: 0,
                expenses: 0
            };
        }

        if (String(item.type).toLowerCase() === "income") {
            monthlyData[month].income += Number(item.amount || 0);
        } else if (String(item.type).toLowerCase() === "expense") {
            monthlyData[month].expenses += Number(item.amount || 0);
        }
    });

    const months = Object.keys(monthlyData);

    if (monthlyReportChart) {
        monthlyReportChart.destroy();
    }

    monthlyReportChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: months,
            datasets: [
                {
                    label: "Income",
                    data: months.map(month => monthlyData[month].income),
                    backgroundColor: "#22c55e"
                },
                {
                    label: "Expenses",
                    data: months.map(month => monthlyData[month].expenses),
                    backgroundColor: "#ef4444"
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "top"
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Currency formatting
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}