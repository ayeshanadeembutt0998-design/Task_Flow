# 🚀 Task Flow

Task Flow is a responsive Employee Task Management System built with React and Tailwind CSS.

It allows an admin to create and assign tasks to employees, while employees can view, accept, complete, or fail their assigned tasks.

The project also includes task statistics, search and filtering, localStorage data persistence, and a light/dark theme switcher.

---

# ✨ Features

## 👨‍💼 Admin Dashboard

- Create new tasks
- Assign tasks to employees
- Set task due dates
- Select task categories
- View employee task overview
- View New Tasks statistics
- View Active Tasks statistics
- View Completed Tasks statistics
- View Failed Tasks statistics
- Employee-wise task tracking

---

## 👨‍💻 Employee Dashboard

- View assigned tasks
- Search tasks
- Filter tasks by status
- Accept new tasks
- Mark active tasks as completed
- Mark tasks as failed
- View task details
- View assigned date
- View due date
- View task category

---

# 🎨 Theme

Task Flow supports:

- 🌙 Dark Mode
- ☀️ Light Mode

The theme can be changed using the theme switcher in the dashboard header.

---

# 💾 Data Persistence

Task data is stored in the browser's `localStorage`.

This means:

- Created tasks remain after refreshing the page
- Task status changes are saved
- Data is loaded again when the application starts

---

# 🔐 Login System

The application has two types of users:

- Admin
- Employee

Users are authenticated using their email and password.

After login, the application displays the appropriate dashboard based on the user's role.

---

# ⚙️ Technologies Used

- React
- JavaScript
- Tailwind CSS
- Vite
- Lucide React
- HTML
- CSS
- localStorage

---

# 🧠 React Concepts Used

This project helped me practice several important React concepts:

- Components
- Props
- State
- useState
- useEffect
- Event Handling
- Conditional Rendering
- List Rendering
- Array Methods
- Lifting State Up
- One-Way Data Flow
- Parent-to-Child Communication
- Child-to-Parent Communication using Callback Props
- Controlled Inputs
- Form Handling
- Component Reusability

---

# 📊 Task Flow

The basic task flow is:

Admin Login
↓
Admin Dashboard
↓
Create Task
↓
Assign Task
↓
Employee Login
↓
Employee Dashboard
↓
Accept Task
↓
Active Task
↓
Complete / Fail Task
↓
Task Statistics Update

---

# 💡 Project Structure

```text
src/
│
├── components/
│   ├── AdminHeader.jsx
│   ├── EmployeeHeader.jsx
│   ├── CreateTask.jsx
│   ├── EmployeeTaskOverview.jsx
│   ├── EmployeeTaskRow.jsx
│   ├── EmployeeTasks.jsx
│   ├── StatCard.jsx
│   └── TaskCard.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── AdminDashboard.jsx
│   └── EmployeeDashboard.jsx
│
├── data/
│   └── users.js
│
├── App.jsx
└── main.jsx
