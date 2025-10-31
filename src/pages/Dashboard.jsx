import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import Chart from "../components/Chart";
import "../styles/dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="cards-container">
          <Card title="المستخدمين" value="1500" />
          <Card title="المبيعات" value="$12,000" />
          <Card title="الطلبات" value="320" />
        </div>
        <div className="charts-container">
          <Chart />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;