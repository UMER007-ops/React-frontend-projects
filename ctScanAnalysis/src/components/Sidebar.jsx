import React, { useEffect, useRef,useState } from "react";
import { useNavigate, useLocation  } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation(); // Get the current location (route)
    const [activeItem, setActiveItem] = useState("Dashboard");  // State to track the active item
    const [isOpen, setIsOpen] = useState(false);

    // Update active item based on the current location
    useEffect(() => {
      const path = location.pathname.split("/")[1]; // Get the path name (dashboard, history, etc.)
      setActiveItem(path); // Set the active item based on the current route
    }, [location]); // Re-run this effect whenever the location changes

    const handleItemClick = (label) => {
      const routeMapping = {
        Dashboard: "dashboard",
        History: "history",
        Reminders: "reminders",
        Settings: "settings",
        Subscription: "subscription",
      };
  
      const route = routeMapping[label];
      if (route) {
        navigate(`/${route}`); // Navigate to the selected route
      }
    };

    const handleLogout = () => {
        navigate("/");
    };
  return (
    <>
        {/* Logo, Heading, and Hamburger for Small Screens */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white shadow-md w-full">
        {/* Hamburger Menu Button */}
        <button
          className="text-gray-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Logo and Heading */}
        <div className="flex items-center gap-3">
          <img src="/src/images/logo.png" alt="Logo" className="w-8 h-8" />
          <h1 className="text-lg font-bold text-gray-800">MediVision AI</h1>
        </div>
      </div>

      {/* Sidebar for Large Screens */}
      <div className="hidden lg:flex lg:w-64 flex-col justify-between h-full bg-white p-6">
        {/* Logo and Heading */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <img src="/src/images/logo.png" alt="Logo" className="w-8 h-8" />
            <h1 className="text-lg font-bold text-gray-800">MediVision AI</h1>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-3 mt-18">
            <SidebarItem
              icon="/src/images/home icon.png"
              label="Dashboard"
              active={activeItem === "dashboard"}
              onClick={() => handleItemClick("Dashboard")}
            />
            <SidebarItem
              icon="/src/images/history icon.png"
              label="History"
              active={activeItem === "history"}
              onClick={() => handleItemClick("History")}
            />
            <SidebarItem
              icon="/src/images/reminder icon.png"
              label="Reminders"
              notification="6"
              hasPlus
              active={activeItem === "reminders"}
              onClick={() => handleItemClick("Reminders")}
            />
            <SidebarItem
              icon="/src/images/setting icon.png"
              label="Settings"
              active={activeItem === "settings"}
              onClick={() => handleItemClick("Settings")}
            />
            <SidebarItem
              icon="/src/images/black subscription icon.png"
              label="Subscription"
              active={activeItem === "Subscription"}
              onClick={() => handleItemClick("Subscription")}
            />
          </nav>
        </div>

        {/* Bottom Items */}
        <div className="mt-22">
          <SidebarItem icon="/src/images/storage icon.png" progress />
          <SidebarItem icon="/src/images/logout icon.png" label="Log out"  onClick={handleLogout}/>
        </div>
      </div>

      {/* Dropdown Menu for Small Screens */}
      {isOpen && (
        <div className="absolute top-16 left-0 z-10 w-3/4 bg-white shadow-lg p-4 rounded-md lg:hidden">
          <nav className="flex flex-col gap-4">
            <SidebarItem
              icon="/src/images/home icon.png"
              label="Dashboard"
              active={activeItem === "Dashboard"}
              onClick={() => handleItemClick("Dashboard")}
            />
            <SidebarItem
              icon="/src/images/history icon.png"
              label="History"
              active={activeItem === "History"}
              onClick={() => handleItemClick("History")}
            />
            <SidebarItem
              icon="/src/images/reminder icon.png"
              label="Reminders"
              notification="6"
              hasPlus
              active={activeItem === "Reminders"}
              onClick={() => handleItemClick("Reminders")}
            />
            <SidebarItem
              icon="/src/images/setting icon.png"
              label="Settings"
              active={activeItem === "Settings"}
              onClick={() => handleItemClick("Settings")}
            />
            <SidebarItem
              icon="/src/images/black subscription icon.png"
              label="Subscription"
              active={activeItem === "Subscription"}
              onClick={() => handleItemClick("Subscription")}
            />
          </nav>
          <div className="mt-4">
            <SidebarItem icon="/src/images/storage icon.png" progress />
            <SidebarItem icon="/src/images/logout icon.png" label="Log out"  onClick={handleLogout}/>
          </div>
        </div>
      )}
    </>
  )
}

// Sidebar Item
const SidebarItem = ({
    icon,
    label="",
    active,
    onClick,
    notification,
    hasPlus,
    progress,
  }) => (
    <div
      className={`flex items-center gap-4 p-3 rounded-md ${
        active
          ? "bg-blue-500 text-white"
          : "text-gray-800 hover:bg-blue-200 hover:text-gray-900"
      }`}
      onClick={onClick}
    >
      <img src={icon} alt={`${label} icon`} className="w-6 h-6" />
      <span className="flex-1">{label}</span>
      {hasPlus && (
        <span className="text-gray-800 px-2 py-0.5 text-lg">
          +
        </span>
      )}
      {notification && (
        <span className="ml-auto bg-orange-500 text-gray-800 rounded-md text-xs font-bold p-2 w-5 h-5 flex items-center justify-center">
          {notification}
        </span>
      )}
      {progress && (
        <div className="-ml-4 text-xl w-full mt-2">
          {/* Label above the progress bar */}
          <span className="text-gray-800 text-lg mb-1">Storage (55% full)</span>
          
          {/* Progress bar */}
          <div className="w-full bg-gray-300 rounded-full h-1">
            <div
              className="bg-blue-500 h-1 rounded-full"
              style={{ width: "55%" }}
            ></div>
          </div>
  
          {/* Text below the progress bar */}
          <span className="text-gray-800 mt-1 text-sm">55 MB of 100 MB used</span>
        </div>
      )}
    </div>
  );
  

export default Sidebar