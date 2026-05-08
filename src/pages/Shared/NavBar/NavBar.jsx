import { Link } from "react-router-dom";
import logo from "../../../assets/logo.svg";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { FaCalendarCheck, FaSignOutAlt, FaBars } from "react-icons/fa";
import useAdmin from "../../../hooks/useAdmin";

const NavBar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {})
      .catch((error) => console.log(error));
  };
  const [isAdmin] = useAdmin();

  const navLinks = (
    <>
      <li>
        <Link
          className="relative hover:text-orange-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all"
          to="/"
        >
          Home
        </Link>
      </li>
      {isAdmin && (
        <li>
          <Link
            className="relative hover:text-orange-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all"
            to="/dashboard"
          >
            Dashboard
          </Link>
        </li>
      )}

      <li>
        <Link
          className="relative hover:text-orange-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all"
          to="/addReview"
        >
          Add Review
        </Link>
      </li>

      {user?.email ? (
        <li>
          <Link
            className="relative hover:text-orange-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all"
            to="/bookings"
          >
            My Bookings
          </Link>
        </li>
      ) : (
        <li>
          <Link
            className="relative hover:text-orange-400 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-orange-500 hover:after:w-full after:transition-all"
            to="/login"
          >
            Login
          </Link>
        </li>
      )}
    </>
  );

  return (
    <div
      className="sticky top-4 z-50 px-4 md:px-8 backdrop-blur-xl bg-black/60 border-b b
    order-orange-500/10 shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
    >
      <div className="navbar max-w-[1450px] mx-auto min-h-[80px] md:h-24text-white rounded-[28px] border border-orange-500/10 bg-black/55 backdrop-blur-2xl shadow-[0_15px_60px_rgba(0,0,0,0.55)] px-6">
        {/* MOBILE MENU */}
        <div className="navbar-start lg:hidden">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="w-11 h-11 rounded-full bg-orange-500/10 border border-orange-500/20 flex justify-center items-center text-orange-400"
            >
              <FaBars size={22} />
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-4 z-[999] p-4 shadow-2xl bg-black/90 backdrop-blur-xl rounded-2xl w-56 border border-orange-500/20 space-y-2"
            >
              {navLinks}
            </ul>
          </div>
        </div>

        {/* LOGO */}
        <div className="navbar-start hidden lg:flex">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="relative">
              <img
                src={logo}
                className="h-14 drop-shadow-[0_0_18px_rgba(255,115,0,0.35)] group-hover:rotate-6 transition duration-500"
                alt=""
              />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full animate-ping"></span>
            </div>

            <div>
              <h2 className="text-xl font-black tracking-wide">CAR DOCTOR</h2>
              <p className="text-[11px] text-orange-400 tracking-[4px] uppercase">
                Smart Auto Care
              </p>
            </div>
          </Link>
        </div>

        {/* MOBILE LOGO */}
        <div className="navbar-start lg:hidden ml-3">
          <Link to="/">
            <img src={logo} className="h-12" alt="" />
          </Link>
        </div>

        {/* CENTER MENU */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-8 px-1 text-[16px] font-medium">
            {navLinks}
          </ul>
        </div>

        {/* RIGHT SIDE */}
        <div className="navbar-end gap-4">
          <div className="hidden xl:flex items-center gap-2 mr-3 text-xs text-green-400 bg-green-500/10 px-3 py-2 rounded-full border border-green-500/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
            System Online
          </div>

          {user?.email && (
            <div className="dropdown dropdown-end">
              {/* CLICKABLE USER ICON */}
              <div
                tabIndex={0}
                role="button"
                className="relative flex items-center gap-3 cursor-pointer group ml-2"
              >
                <div className="relative">
                  <img
                    src={
                      user?.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"
                    }
                    alt=""
                    className="w-12 h-12 rounded-full border-2 border-orange-500 shadow-[0_0_20px_rgba(255,115,0,0.4)] group-hover:scale-110 transition"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border border-white"></span>
                </div>

                <div className="hidden xl:block text-left">
                  <h2 className="text-sm font-bold text-white leading-none">
                    {user?.displayName || "Driver"}
                  </h2>
                  <p className="text-xs text-orange-400">
                    {isAdmin ? "Admin " : "Normal User"}
                  </p>
                </div>
              </div>

              {/* HIDDEN DROPDOWN MENU */}
              <ul
                tabIndex={0}
                className="dropdown-content mt-5 z-[999] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] menu menu-sm bg-black/90 backdrop-blur-2xl rounded-3xl w-64 border border-orange-500/20 space-y-3"
              >
                <li className="pointer-events-none border-b border-white/10 pb-3 mb-2">
                  <h2 className="font-bold text-white">
                    {user?.displayName || "Driver"}
                  </h2>
                  <p className="text-xs text-orange-400">{user?.email}</p>
                  <p className="text-[11px] text-green-400 mt-1">
                    {isAdmin
                      ? "Admin Privilege Enabled"
                      : "Customer Account Active"}
                  </p>
                </li>

                <li>
                  <Link
                    to="/profile"
                    className="hover:bg-orange-600/20 rounded-xl"
                  >
                    Profile Center
                  </Link>
                </li>

                <li>
                  <Link
                    to="/bookings"
                    className="hover:bg-orange-600/20 rounded-xl"
                  >
                    <FaCalendarCheck /> My Bookings
                  </Link>
                </li>

                {isAdmin && (
                  <li>
                    <Link
                      to="/dashboard"
                      className="hover:bg-orange-600/20 rounded-xl"
                    >
                      Dashboard Panel
                    </Link>
                  </li>
                )}

                <li>
                  <a
                    onClick={handleLogOut}
                    className="hover:bg-red-500/20 rounded-xl cursor-pointer"
                  >
                    <FaSignOutAlt /> Logout
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
