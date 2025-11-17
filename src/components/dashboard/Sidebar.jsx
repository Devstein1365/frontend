import React from "react";
import Logo from "../ui/Logo";
import {
  FiHome,
  FiDollarSign,
  FiCreditCard,
  FiSend,
  FiGift,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Sidebar = ({
  activeSection,
  setActiveSection,
  isCollapsed,
  setIsCollapsed,
}) => {
  const handleLogout = () => {
    localStorage.removeItem("weaPath_token");
    window.location.href = "/auth";
  };

  const menuItems = [
    { id: "overview", label: "Overview", icon: FiHome },
    { id: "income", label: "Income", icon: FiDollarSign },
    { id: "expenses", label: "Expenses", icon: FiCreditCard },
    { id: "transfers", label: "Transfers", icon: FiSend },
    { id: "gifts", label: "Gifts", icon: FiGift },
  ];

  return (
    <aside
      className={`${
        isCollapsed ? "w-20" : "w-64"
      } bg-[#163C30] text-white flex flex-col transition-all duration-300`}
    >
      {/* Logo & Toggle */}
      <div className="p-6 border-b border-[#0E7F61] flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E9F7C] rounded-full flex items-center justify-center">
              <Logo />
            </div>
            <h1 className="text-xl font-bold">weaPath</h1>
          </div>
        )}
        {isCollapsed && (
          <div className="w-10 h-10 bg-[#1E9F7C] rounded-full flex items-center justify-center mx-auto">
            <Logo />
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <div className="px-4 py-3 border-b border-[#0E7F61]">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md hover:bg-[#0E7F61] transition-colors"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <FiMenu size={20} /> : <FiX size={20} />}
          {!isCollapsed && <span className="text-sm">Collapse</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                activeSection === item.id
                  ? "bg-[#1E9F7C]"
                  : "hover:bg-[#0E7F61]"
              }`}
              title={isCollapsed ? item.label : ""}
            >
              <Icon size={20} />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 space-y-2 border-t border-[#0E7F61]">
        <button
          onClick={() => setActiveSection("settings")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
            activeSection === "settings" ? "bg-[#1E9F7C]" : "hover:bg-[#0E7F61]"
          }`}
          title={isCollapsed ? "Settings" : ""}
        >
          <FiSettings size={20} />
          {!isCollapsed && <span>Settings</span>}
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-md hover:bg-[#F31260] transition-colors"
          title={isCollapsed ? "Logout" : ""}
        >
          <FiLogOut size={20} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
