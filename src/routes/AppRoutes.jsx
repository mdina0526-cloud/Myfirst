import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      {/* تقدر تضيف صفحات تانية هنا */}
    </Routes>
  );
};

export default AppRoutes;