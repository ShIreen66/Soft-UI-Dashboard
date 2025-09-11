import React, { useState } from "react";
import {
  MdDashboard,
  MdTableChart,
  MdCreditCard,
  MdViewInAr,
  MdSettingsBackupRestore,
  MdPerson,
  MdLogin,
  MdRocketLaunch,
  MdMenu,
  MdClose,
} from "react-icons/md";

const Sidebar = () => {
  const [active, setActive] = useState("Dashboard");
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: MdDashboard },
    { name: "Tables", icon: MdTableChart },
    { name: "Billing", icon: MdCreditCard },
    { name: "Virtual Reality", icon: MdViewInAr },
    { name: "RTL", icon: MdSettingsBackupRestore },
  ];

  const accountItems = [
    { name: "Profile", icon: MdPerson },
    { name: "Sign In", icon: MdLogin },
    { name: "Sign Up", icon: MdRocketLaunch },
  ];

  const renderItem = (item) => {
    const Icon = item.icon;
    const isActive = active === item.name;

    return (
      <li
        key={item.name}
        onClick={() => {
          setActive(item.name);
          setIsOpen(false); // close sidebar on mobile after click
        }}
        className={`flex items-center gap-3 px-3 py-2 rounded-xl cursor-pointer transition
          ${isActive ? "bg-white shadow-md" : ""}
        `}
      >
        <div
          className={`flex items-center justify-center w-9 h-9 rounded-lg shadow-md
            ${isActive ? "bg-cyan-500 text-white" : "bg-white text-gray-600"}
          `}
        >
          <Icon size={20} />
        </div>
        <span
          className={`font-medium ${
            isActive ? "text-gray-800" : "text-gray-600"
          }`}
        >
          {item.name}
        </span>
      </li>
    );
  };

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white shadow-md rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full w-64 bg-gray-50 shadow-lg p-6 z-40 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo */}
        <div className="mb-8 flex items-center gap-2">
          <div className="p-2 bg-gray-200 rounded-lg shadow-md">
            <MdDashboard className="text-gray-700" size={20} />
          </div>
          <h1 className="text-lg font-bold text-gray-800">Soft UI Dashboard</h1>
        </div>

        {/* Main Navigation */}
        <div className="mb-8">
          <ul className="space-y-1">{menuItems.map(renderItem)}</ul>
        </div>

        {/* Account Pages */}
        <div className="mb-8">
          <p className="text-gray-400 uppercase text-xs font-semibold mb-2">
            Account Pages
          </p>
          <ul className="space-y-1">{accountItems.map(renderItem)}</ul>
        </div>

        {/* Help Card */}
        <div className="mt-auto ml-0 w-55 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl p-3 text-white shadow-lg">
          <div className="flex flex-col items-start">
            <div className="bg-white w-10 h-10 flex items-center justify-center rounded-2xl mb-2 shadow-md">
              <span className="text-blue-500 font-bold text-2xl">★</span>
            </div>

            <h3 className="font-bold text-md">Need help?</h3>
            <p className="text-sm opacity-90">Please check our docs</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
