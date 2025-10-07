# 🛍️ Inventory Management System

## Overview
The **Inventory Management System** is a full-stack web application designed to help **small and medium clothing businesses** efficiently manage their inventory, track sales, generate reports, and forecast demand using AI insights. The system provides **role-based dashboards** for Admins, Managers, and Sales Staff, enabling seamless coordination and real-time visibility of business operations.

---

## 🚀 Features

### 👑 Admin Dashboard
- Manage inventory (add, update, or remove products)
- Add or remove users and assign roles
- View and export sales reports
- Access AI-powered demand forecasting
- Toggle between **light/dark mode**
- Secure **logout functionality**

### 🧾 Manager Dashboard
- Monitor inventory levels and sales performance
- Approve or reject sales orders
- Receive restocking alerts for low-stock items
- Track employee performance metrics
- Dark mode and logout options

### 👕 Sales Staff Dashboard
- View available inventory
- Record and process sales transactions
- Update stock levels in real time
- Generate simple sales summaries

---

## 🧠 AI Features
- **Sales forecasting** using time-series prediction models
- **Demand trend insights** for optimal restocking
- Future scope for **AI-driven recommendations** on pricing and promotions

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js, Tailwind CSS / Material UI |
| **Backend** | Django, Django REST Framework |
| **Database** | SQLite / PostgreSQL |
| **AI Module** | Python (NumPy, Pandas, Scikit-learn, Prophet) |
| **Version Control** | Git & GitHub |
| **Deployment (optional)** | Render / Vercel / Heroku |

---

## ⚙️ Installation

### 1. Clone the repository
```bash
git clone https://github.com/Rakshita1705/inventory_management_.git
cd inventory_management_
```

### 2. Backend Setup (Django)
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # On Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. Frontend Setup (React)
```bash
cd frontend
npm install
npm start
```

Access the app at **http://localhost:3000/** (frontend) and **http://127.0.0.1:8000/** (backend).

---

## 🔐 Roles & Access
| Role | Access Level |
|------|---------------|
| Admin | Full access to all modules |
| Manager | Limited access (inventory, approval, performance) |
| Sales Staff | Basic access (sales entry, stock view) |

---

## 📊 Example Use Case
1. The **Sales Staff** logs in and records new transactions.
2. **Managers** review daily sales and approve orders.
3. The **Admin** checks AI-generated sales forecasts to plan restocking.

---

## 🌙 Dark Mode
All dashboards support a modern dark/light theme toggle for better user experience.

---

## 🧱 Folder Structure
```
inventory_management_/
│
├── backend/
│   ├── manage.py
│   ├── inventory_app/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   └── package.json
│
└── README.md
```

---

## 🤖 Future Enhancements
- Integration with **machine learning APIs** for advanced forecasting
- **Email notifications** for low stock or order approvals
- **Data visualization dashboard** using Chart.js or Recharts
- **Mobile-responsive design**

---

## 👩‍💻 Author
**Rakshita Bhagya Shri**  
💼 [GitHub](https://github.com/Rakshita1705)  
📧 Contact for collaboration or project inquiries.

---

## 🪪 License
This project is licensed under the **MIT License** – you’re free to use, modify, and distribute with proper attribution.
