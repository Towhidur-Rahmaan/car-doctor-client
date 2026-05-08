import { Link } from "react-router-dom";

import { motion } from "framer-motion";
import { FaTools, FaArrowLeft } from "react-icons/fa";

const ErrorPage = () => {
  return (
    <div className="bg-gradient-to-b from-black via-gray-950 to-black min-h-screen text-white overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 py-24 text-center relative">
        <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-10 right-20 w-72 h-72 bg-orange-600/10 rounded-full blur-[150px]"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <div className="text-8xl md:text-9xl text-orange-500 mb-6 flex justify-center">
            <FaTools />
          </div>

          <h1 className="text-[100px] md:text-[180px] font-black text-orange-600 leading-none">
            404
          </h1>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Route Under Repair
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-8 mb-10">
            Looks like this road is currently in the garage. Our mechanics are
            working hard, but the page you requested cannot be found.
          </p>

          <Link to="/">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold hover:scale-105 transition shadow-[0_0_25px_rgba(255,115,0,0.4)] flex items-center gap-3 mx-auto">
              <FaArrowLeft />
              Back To Home
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ErrorPage;
