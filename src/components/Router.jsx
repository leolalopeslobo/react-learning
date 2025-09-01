import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/dashboard';
import Transactions from './pages/transaction';
import NotFound from './pages/NotFound';
import Sidebar from './shared/sidebar';

const menuItems = [
  { label: "Home", path: "/dashboard" },
  { label: "Transactions", path: "/transaction" },
  { label: "Reports", path: "/reports" },
  { label: "Settings", path: "/settings" },
];

const AppRouter = () => {
  const location = useLocation();
  const [selectedMenu, setSelectedMenu] = useState("Home");

  // Extract all valid sidebar paths directly from menuItems
  const sidebarPaths = menuItems.map(item => item.path);

  // Hide sidebar only if:
  // - on login/register OR
  // - current path is not a sidebar path
  const blockedSidebar = ["/login", "/register"].includes(location.pathname) || !sidebarPaths.includes(location.pathname);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        heading="My App"
        menuItems={menuItems}
        selectedMenu={selectedMenu}
        setSelectedMenu={setSelectedMenu}
        dontShow={blockedSidebar} // 💡 this drives sidebar visibility
      />
      <div style={{ flex: 1, padding: "20px" }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transaction" element={<Transactions />} />
          <Route path="/reports" element={<h2>Reports Page</h2>} />
          <Route path="/settings" element={<h2>Settings Page</h2>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
};

export default AppRouter;
