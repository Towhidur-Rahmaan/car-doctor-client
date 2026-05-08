import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRightLong, FaEye } from "react-icons/fa6";

const ServicesCard = ({ service, index, setSelectedService }) => {
  const { _id, title, img, price } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className="group relative bg-white/70 backdrop-blur-xl border border-orange-100 rounded-[30px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_rgba(255,115,0,0.25)] transition-all duration-500"
    >
      {/* number badge */}
      <div className="absolute top-5 left-5 z-20 bg-orange-600 text-white text-sm px-4 py-2 rounded-full font-bold shadow-lg">
        0{index + 1}
      </div>

      {/* image */}
      <div className="overflow-hidden h-[220px] sm:h-[250px] relative">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* shine */}
      <div className="absolute top-0 left-[-100%] w-full h-full bg-white/10 skew-x-12 group-hover:left-[150%] transition-all duration-1000"></div>

      {/* body */}
      <div className="p-5 sm:p-8 relative z-10">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition">
          {title}
        </h2>

        <p className="text-gray-500 leading-7 mb-6">
          Advanced automotive repair with certified experts, precision tools and
          guaranteed performance.
        </p>

        {/* top row */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-2xl font-black text-orange-600">${price}</p>

          <button
            onClick={() => setSelectedService(service)}
            className="
              w-12 h-12 rounded-full
              bg-black text-white
              flex justify-center items-center
              hover:bg-orange-600
              transition
            "
          >
            <FaEye />
          </button>
        </div>

        {/* book button */}
        <Link to={`/service/${_id}`} className="group block">
          <button
            className="
              relative overflow-hidden
              w-full h-14
              rounded-full
              bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600
              text-white font-semibold
              flex items-center justify-center gap-2
              shadow-[0_10px_30px_rgba(255,115,0,0.35)]
              transition-all duration-500
              group-hover:shadow-[0_20px_60px_rgba(255,115,0,0.6)]
              group-hover:scale-105
            "
          >
            <span className="absolute inset-0 rounded-full bg-orange-400 opacity-0 group-hover:opacity-30 blur-xl transition duration-500"></span>

            <span className="absolute inset-0 scale-0 group-hover:scale-150 bg-white/10 rounded-full transition duration-700"></span>

            <span className="relative z-10 flex items-center gap-2">
              Book Now
              <FaArrowRightLong className="transition-transform duration-500 group-hover:translate-x-2" />
            </span>
          </button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ServicesCard;
