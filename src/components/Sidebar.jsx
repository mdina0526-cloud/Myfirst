import React from "react";
import { Link } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">لوحة التحكم</h2>
      <ul>
        <li>
          <Link to="/">
            <DashboardIcon /> داشبورد
          </Link>
        </li>
        <li>
          <Link to="#">
            <PeopleIcon /> المستخدمين
          </Link>
        </li>
        <li>
          <Link to="#">
            <ShoppingCartIcon /> الطلبات
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;