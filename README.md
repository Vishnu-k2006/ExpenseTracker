
# Personal Expense Tracker 💰

A responsive web-based Personal Expense Tracker developed using HTML, CSS, and JavaScript. The application helps users manage their daily income and expenses, monitor their balance, and analyze their financial activities through interactive charts and reports.

## 📌 Project Overview

The Personal Expense Tracker is designed to make personal financial management easier. Users can register, log in, record income and expenses, view transaction history, and generate financial reports.

## ✨ Features

- User Registration and Login
- Secure Authentication (through backend API)
- Interactive Dashboard
- Add, View, Edit, and Delete Expenses
- Add, View, Edit, and Delete Income
- Monthly Income and Expense Analysis
- Category-wise Expense Reports
- User Profile Management
- Interactive Charts using Chart.js
- Responsive Design
- Indian Rupee (₹) Currency Formatting

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage Structure |
| CSS3 | Styling and Responsive Design |
| JavaScript | Frontend Functionality |
| Chart.js | Data Visualization |
| REST API | Backend Communication |
| VS Code | Development Environment |
| Git & GitHub | Version Control |

## 📂 Project Structure

```text
Personal-Expense-Tracker/
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── expenses.html
├── income.html
├── reports.html
├── profile.html
│
├── css/
│   ├── style.css
│   ├── auth.css
│   ├── dashboard.css
│   └── responsive.css
│
├── js/
│   ├── config.js
│   ├── api.js
│   ├── auth.js
│   ├── dashboard.js
│   ├── expenses.js
│   ├── income.js
│   ├── reports.js
│   ├── profile.js
│   └── utils.js
│
├── assets/
│   └── images/
│
└── README.md
```

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

Open the downloaded project folder in Visual Studio Code.

### 3. Configure Backend API

Open:

```text
js/config.js
```

Set the backend API base URL according to your backend developer's configuration.

### 4. Run the Application

You can use the VS Code Live Server extension.

1. Open `index.html`.
2. Right-click the file.
3. Select **Open with Live Server**.
4. The application will open in your browser.

**Note:** Backend-dependent features require the backend server to be running and correctly configured.

## 🔗 Backend API Integration

The frontend communicates with the backend through REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | Logout user |
| GET | `/api/users/profile` | Fetch user profile |
| GET | `/api/transactions` | Fetch transactions |
| POST | `/api/transactions` | Add transaction |
| PUT | `/api/transactions/{id}` | Update transaction |
| DELETE | `/api/transactions/{id}` | Delete transaction |
| GET | `/api/dashboard/summary` | Fetch dashboard summary |
| GET | `/api/dashboard/monthly` | Fetch monthly statistics |

**Note:** API request and response formats must match the backend implementation.

## 📊 Application Modules

### 1. Authentication
Allows users to register and log in to their accounts.

### 2. Dashboard
Displays:
- Total Balance
- Total Income
- Total Expenses
- Monthly Financial Overview
- Recent Transactions

### 3. Expense Management
Allows users to add, view, edit, and delete expense records.

### 4. Income Management
Allows users to manage their income records.

### 5. Reports
Provides financial insights through:
- Monthly Income vs Expense Charts
- Category-wise Expense Charts
- Savings Summary

### 6. Profile Management
Allows users to view and update their personal profile information.

## 📱 Responsive Design

The application is designed to work across:
- Desktop Computers
- Laptops
- Tablets
- Mobile Phones

## 👨‍💻 Development Team

| Team Member | Responsibility |
|---|---|
| Person A | Frontend Development & UI/UX |
| Person B | Backend Development & API Integration |
| Person C | Database Management & Supporting Modules |

## 🔮 Future Enhancements

- Export reports as PDF or Excel
- Budget planning and tracking
- Monthly spending limits
- Email notifications
- Dark Mode
- Advanced financial analytics

## 📄 License

This project is developed for academic and educational purposes.

---

**Personal Expense Tracker**  
*Track Your Money. Manage Your Future.*
