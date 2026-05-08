import { Outlet, NavLink } from "react-router-dom";
import {
  FaCalendarCheck,
  FaCommentDots,
  FaToolbox,
  FaClipboardList,
  FaPlusCircle,
  FaHome,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useState } from "react";
import useAdmin from "../hooks/useAdmin";

const DashboardLayout = () => {
  const [isAdmin] = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItemStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
      isActive
        ? "bg-orange-600 text-white"
        : "hover:bg-orange-600/20 text-gray-300"
    }`;

  return (
    <div className="min-h-screen bg-[#070707] text-white flex relative overflow-hidden">
      {/* MOBILE TOP BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/10 px-4 py-4 flex justify-between items-center">
        <h2 className="text-xl font-black text-orange-500">DASHBOARD</h2>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white text-2xl"
        >
          {sidebarOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        ></div>
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed md:static top-0 left-0 z-50
          h-screen w-72
          bg-[#111111]
          border-r border-white/10
          backdrop-blur-2xl
          p-6
          transform transition-transform duration-300

          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}

          md:translate-x-0
        `}
      >
        {/* CLOSE BUTTON MOBILE */}
        <div className="flex justify-between items-center mb-10 md:hidden">
          <h2 className="text-2xl font-black text-orange-500">ADMIN OS</h2>

          <button onClick={() => setSidebarOpen(false)} className="text-xl">
            <FaTimes />
          </button>
        </div>

        {/* DESKTOP TITLE */}
        <h2 className="hidden md:block text-3xl font-black text-orange-500 mb-12">
          ADMIN OS
        </h2>

        <ul className="space-y-4">
          {isAdmin && (
            <>
              <li>
                <NavLink
                  to="/dashboard"
                  end
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaClipboardList />
                  Dashboard Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/manageServices"
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaToolbox />
                  Manage Services
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/manageBookings"
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaCalendarCheck />
                  Manage Bookings
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/addService"
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaPlusCircle />
                  Add Service
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/manageReviews"
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaCommentDots />
                  Manage Reviews
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/"
                  className={navItemStyle}
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaHome />
                  Home
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 w-full p-4 sm:p-6 md:p-8 pt-24 md:pt-8 overflow-x-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
