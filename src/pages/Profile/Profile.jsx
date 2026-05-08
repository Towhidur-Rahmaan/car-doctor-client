import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import useAdmin from "../../hooks/useAdmin";
import { motion } from "framer-motion";
import {
  FaUserShield,
  FaEnvelope,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaCarSide,
} from "react-icons/fa";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [isAdmin] = useAdmin();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/bookings?email=${user?.email}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setBookings(data));
  }, [user]);

  const confirmed = bookings.filter((b) => b.status === "confirm").length;
  const pending = bookings.length - confirmed;

  return (
    <div className="min-h-screen bg-[#050505] py-20 px-4 text-white">
      <div className="max-w-[1200px] mx-auto">
        {/* top profile glass */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[35px] p-10 shadow-[0_20px_80px_rgba(255,115,0,0.12)]"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src={user?.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
              className="w-32 h-32 rounded-full border-4 border-orange-500 shadow-[0_0_30px_rgba(255,115,0,0.4)]"
            />

            <div>
              <h2 className="text-4xl font-black">
                {user?.displayName || "Car Doctor User"}
              </h2>
              <p className="text-orange-400 mt-2 flex items-center gap-2">
                <FaEnvelope /> {user?.email}
              </p>

              <p className="mt-2 flex items-center gap-2 text-green-400">
                <FaUserShield />
                {isAdmin ? "Administrator Account" : "Normal User Account"}
              </p>

              <p className="mt-2 flex items-center gap-2 text-gray-400">
                <FaCalendarAlt />
                Joined Secure Platform
              </p>
            </div>
          </div>
        </motion.div>

        {/* stats cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
            <FaCarSide className="text-4xl text-orange-500 mb-4" />
            <h2 className="text-3xl font-black">{bookings.length}</h2>
            <p className="text-gray-400">Total Bookings</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
            <FaCheckCircle className="text-4xl text-green-400 mb-4" />
            <h2 className="text-3xl font-black">{confirmed}</h2>
            <p className="text-gray-400">Confirmed Services</p>
          </div>

          <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
            <FaClock className="text-4xl text-yellow-400 mb-4" />
            <h2 className="text-3xl font-black">{pending}</h2>
            <p className="text-gray-400">Pending Approvals</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
