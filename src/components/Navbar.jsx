import React from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>Dashboard</h2>
      <div className="navbar-icons">
        <NotificationsIcon />
        <AccountCircleIcon />
      </div>
    </div>
  );
};

export default Navbar;