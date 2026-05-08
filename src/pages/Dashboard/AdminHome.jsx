import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaCarCrash,
  FaMoneyBillWave,
  FaCalendarCheck,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

const AdminHome = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/admin-stats`)
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  const cards = [
    {
      title: "Total Services",
      value: stats.services || 0,
      icon: <FaCarCrash />,
    },
    {
      title: "Total Bookings",
      value: stats.bookings || 0,
      icon: <FaCalendarCheck />,
    },
    {
      title: "Total Users",
      value: stats.users || 0,
      icon: <FaUsers />,
    },
    {
      title: "Revenue",
      value: `$${stats.revenue || 0}`,
      icon: <FaMoneyBillWave />,
    },
    {
      title: "Pending Orders",
      value: stats.pending || 0,
      icon: <FaClock />,
    },
    {
      title: "Confirmed Orders",
      value: stats.confirmed || 0,
      icon: <FaCheckCircle />,
    },
  ];

  return (
    <div>
      <h2 className="text-4xl font-black mb-10 text-orange-500">
        Live Business Analytics
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-[0_0_30px_rgba(255,115,0,0.08)]"
          >
            <div className="text-4xl text-orange-500 mb-4">{card.icon}</div>
            <h3 className="text-4xl font-black">{card.value}</h3>
            <p className="text-gray-400 mt-2">{card.title}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AdminHome;
