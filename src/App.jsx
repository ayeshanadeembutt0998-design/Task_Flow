import React, { useEffect, useState } from 'react'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'

const App = () => {

  const [currentUser, setCurrentUser] = useState(null);

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleThemeToggle = () => {
    setIsDark((previous) => !previous);
  };

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  if (currentUser.role === "admin") {
    return (
      <AdminDashboard tasks={tasks} setTasks={setTasks} onLogout={handleLogout} isDark={isDark}
        onThemeToggle={handleThemeToggle} />
    );
  }

  return (
    <EmployeeDashboard currentUser={currentUser} tasks={tasks} setTasks={setTasks} onLogout={handleLogout}
      isDark={isDark} onThemeToggle={handleThemeToggle} />
  );
};

export default App;