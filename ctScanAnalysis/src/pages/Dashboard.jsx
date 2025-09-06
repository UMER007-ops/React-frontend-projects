import React, { useEffect, useRef,useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/sidebar";
import Calendar from "../components/Calendar";
import {
  Chart,
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip, 
  Legend,
} from "chart.js";

// Register required Chart.js components
Chart.register(
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);


const Dashboard = () => {
  /* Add Graph Initialization Script */
  const navigate = useNavigate();
  const chartRef = useRef(null); // Reference to the Chart instance
  const canvasRef = useRef(null); // Reference for the canvas element

  const handleGenerateReport = () => {
    navigate("/generateReport"); // Navigate to the Login page
  };
  
 

  useEffect(() => {
    const ctx = document.getElementById("reportsGraph").getContext("2d");

    // Destroy the existing Chart instance if it exists
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    // Create a new Chart instance
    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
        datasets: [
          {
            label: "Reports Generated",
            data: [10, 25, 50, 80, 90, 60, 70, 100, 85, 95, 80, 70],
            borderColor: "#3b82f6",
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            fill: true,
            tension: 0.4, // Smooth curves
          },
        ],
      },
      options: {
        responsive: true, 
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: {
              display: false,
            },
          },
          y: {
            grid: {
              color: "#e5e7eb",
            },
          },
        },
      },
    });

    // Cleanup the Chart instance on unmount
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, []);
  
  return (
    <div className="flex flex-col lg:flex-row h-screen bg-dashboardBG overflow-x-auto">
      <Sidebar/>
    {/* Main Content and Right Sidebar Container */}
    <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto h-screen">
  {/* Main Content */}
  <div className="flex-1 p-6">
    {/* Search Bar */}
    <header className="flex justify-between items-center mb-6">
      {/* Search Input */}
      <div className="relative w-full max-w-md"> 
        <input
          type="text"
          placeholder="Search"
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="absolute top-3 right-10 text-gray-500">
          <i className="fas fa-microphone"></i>
        </button>
        <button className="absolute top-3 right-3 text-gray-500">
          <i className="fas fa-search"></i>
        </button>
      </div>

      {/* Icons for Small Screens */}
      <div className="flex items-center gap-4 lg:hidden">
        <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          <img
            src="/src/images/notification icon.png"
            alt="Notification"
            className="w-5 h-5"
          />
        </button>
        <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          <img
            src="/src/images/setting icon.png"
            alt="Settings"
            className="w-5 h-5"
          />
        </button>
        <img
          src="/src/images/small human avatar.png"
          alt="User Avatar"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>

    {/* Large Avatar Section for Small Screens */}
    <div className="bg-blue-100 p-4 rounded-lg mb-6 text-center lg:hidden">
      <img
        src="/src/images/large human avatar.png"
        alt="Large Avatar"
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />
      <h3 className="font-bold text-lg">Ashir Afzal</h3>
      <p className="text-sm text-gray-700">25 years old | Karachi</p>
      <p className="text-sm text-gray-700">abc clinic address hehe</p>
    </div>

    {/* Welcome Banner */}
    <div className="relative bg-blue-500 rounded-lg p-6 pb-16 flex flex-col md:flex-row justify-between items-center mb-6 text-white">
      <div className="flex-1">
        <h3 className="text-xl font-bold">Hello, Ashir Afzal</h3>
        <p className="mr-96">Have a nice day and don’t forget to take care of your health!</p>
      </div>
      <img
        src="/src/images/meditation icon.png"
        alt="Meditation"
        className="absolute bottom-0 right-0 w-auto h-56 object-cover"
      />
    </div>
 
    {/* Generate New Report Button */}
    <button
      onClick={handleGenerateReport}
      className="bg-white border border-blue-500 text-blue-500 rounded-lg p-4 w-full flex items-center justify-center font-bold mb-6 hover:bg-blue-100"
    >
      <i className="fas fa-plus-circle mr-2"></i> Generate New Report
    </button>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <Card
        title="Reports Generated This Month"
        value="25"
        icon="/src/images/report icon.png"
      />
      <Card
        title="Reports Generated This Year"
        value="134"
        icon="/src/images/report icon.png"
      />
    </div>

    {/* Graph Section */}
    <div className="bg-white rounded-lg p-6 shadow">
      <h4 className="text-lg font-bold mb-4">Reports Generated: Monthly Breakdown</h4>
      <div className="relative w-full h-64">
        <canvas id="reportsGraph"></canvas>
      </div>
    </div>
  </div>

  {/* Right Sidebar */}
  <div className="relative w-full lg:w-80 bg-white p-6 border-t lg:border-t-0 lg:border-l h-full">
    {/* Top Buttons for Large Screens */}
    <div className="hidden lg:flex items-center justify-between mb-6">
      <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
        <img
          src="/src/images/notification icon.png"
          alt="Notification"
          className="w-5 h-5"
        />
      </button>
      <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
        <img
          src="/src/images/setting icon.png"
          alt="Settings"
          className="w-5 h-5"
        />
      </button>
      <img
        src="/src/images/small human avatar.png"
        alt="User Avatar"
        className="w-10 h-10 rounded-full"
      />
    </div>

    {/* Profile Section for Large Screens */}
    <div className="hidden lg:block bg-blue-100 p-4 rounded-lg mb-6 text-center">
      <img
        src="/src/images/large human avatar.png"
        alt="Large Avatar"
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />
      <h3 className="font-bold text-lg">Ashir Afzal</h3>
      <p className="text-sm text-gray-700">25 years old | Karachi</p>
      <p className="text-sm text-gray-700">abc clinic address hehe</p>
    </div>

    {/* Calendar Section */}
    <Calendar/>

    {/* Recent Reports Section */}
    <div className="absolute left-0 w-full h-screen bg-white p-6">
      <h4 className="font-bold text-lg mb-4">Recent Reports</h4>
      <RecentReport name="Changez Khan" detail="Intracerebral Hemorrhage Detected (78%)" />
      <RecentReport name="Abdullah Hassan" detail="No Hemorrhage" />
      <RecentReport name="Carrot Peter" detail="Subarachnoid Hemorrhage Detected (88%)" />
      <RecentReport name="Changez Khan" detail="Intracerebral Hemorrhage Detected (78%)" />
      <RecentReport name="Abdullah Hassan" detail="No Hemorrhage" />
      <RecentReport name="Carrot Peter" detail="Subarachnoid Hemorrhage Detected (88%)" />
    </div>
  </div>
</div>

</div>
  );
};


// Card Component
const Card = ({ title, value, icon }) => (
  <div className="bg-white rounded-lg shadow p-6 flex items-center">
    <img src={icon} alt="Report Icon" className="w-12 h-12 mr-4" />
    <div>
      <h4 className="text-lg font-bold mb-1">{title}</h4>
      <p className="text-2xl font-bold text-blue-500">{value}</p>
    </div>
  </div>
);


// Recent Report  
const RecentReport = ({ name, detail }) => (
  <div className="flex justify-between items-center border-b py-2">
    <div>
      <p className="font-bold text-sm">{name}</p>
      <p className="text-xs text-gray-600">{detail}</p>
    </div>
    <button className="text-blue-500 text-sm font-bold">View</button>
  </div>
);

export default Dashboard;






