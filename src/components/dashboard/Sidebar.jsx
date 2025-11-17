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
  FiChevronLeft,
  FiChevronRight,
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
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex ${
          isCollapsed ? "w-20" : "w-64"
        } bg-[#163C30] text-white flex-col transition-all duration-300 fixed left-0 top-0 bottom-0 h-screen z-40`}
      >
        {/* Toggle Button - Arrow on edge */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-[#1E9F7C] rounded-full flex items-center justify-center text-white hover:bg-[#14C9A6] transition-colors shadow-lg z-10"
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <FiChevronRight size={16} />
          ) : (
            <FiChevronLeft size={16} />
          )}
        </button>

        {/* Logo */}
        <div className="p-6 border-b border-[#0E7F61] flex items-center justify-between shrink-0">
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

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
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
        <div className="p-4 space-y-2 border-t border-[#0E7F61] shrink-0">
          <button
            onClick={() => setActiveSection("settings")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
              activeSection === "settings"
                ? "bg-[#1E9F7C]"
                : "hover:bg-[#0E7F61]"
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

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#163C30] text-white border-t border-[#0E7F61] z-50">
        <div className="flex items-center justify-around px-2 py-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  activeSection === item.id ? "text-[#1E9F7C]" : "text-white"
                }`}
              >
                <Icon size={20} />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setActiveSection("settings")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-md transition-colors ${
              activeSection === "settings" ? "text-[#1E9F7C]" : "text-white"
            }`}
          >
            <FiSettings size={20} />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
