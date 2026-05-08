import { motion } from "framer-motion";
import {
  FaClock,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="relative mt-40 px-4 overflow-hidden">
      {/* 🌌 background orbs */}
      <div className="absolute w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-[160px] -top-40 left-10 animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[180px] bottom-0 right-10 animate-pulse"></div>

      {/* container */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            Contact <span className="text-orange-500">Us</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Fast response. Premium support. Always available to keep your car
            running perfectly.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* CARD 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 hover:opacity-100 transition"></div>

            <FaClock className="text-4xl text-orange-500 mb-4 animate-pulse" />

            <h3 className="text-xl font-bold text-white">Working Hours</h3>
            <p className="text-gray-300 mt-2">
              Mon - Fri <br />
              <span className="text-white font-semibold">
                7:00 AM - 9:00 PM
              </span>
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 hover:opacity-100 transition"></div>

            <FaPhoneAlt className="text-4xl text-orange-500 mb-4 animate-pulse" />

            <h3 className="text-xl font-bold text-white">Call Us</h3>
            <p className="text-gray-300 mt-2">
              <a
                href="tel:+8801303757573"
                className="text-white font-semibold hover:text-orange-400"
              >
                +880 1303 757573
              </a>
            </p>

            <a
              href="https://wa.me/8801303757573"
              target="_blank"
              className="inline-flex items-center gap-2 mt-4 text-green-400 hover:text-green-300"
            >
              <FaWhatsapp /> WhatsApp Chat
            </a>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 hover:opacity-100 transition"></div>

            <FaMapMarkerAlt className="text-4xl text-orange-500 mb-4 animate-pulse" />

            <h3 className="text-xl font-bold text-white">Location</h3>
            <p className="text-gray-300 mt-2">
              23/2 Kings Street <br />
              <span className="text-white font-semibold">
                Dhaka, Bangladesh
              </span>
            </p>
          </motion.div>
        </div>

        {/* MAP SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-xl"
        >
          <iframe
            className="w-full h-[400px]"
            src="https://www.google.com/maps/embed?pb=!1m18..."
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
