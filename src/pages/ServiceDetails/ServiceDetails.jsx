import { useLoaderData, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaArrowRight,
  FaClock,
  FaTools,
  FaShieldAlt,
  FaUserCog,
  FaCarCrash,
  FaPhoneAlt,
} from "react-icons/fa";

const ServiceDetails = () => {
  const service = useLoaderData();
  const { _id, title, img, price } = service;

  return (
    <div className="bg-gradient-to-b from-white via-orange-50 to-white min-h-screen py-16">
      <div className="max-w-[1350px] mx-auto px-4">
        {/* top image */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[40px] overflow-hidden shadow-[0_20px_80px_rgba(255,115,0,0.18)]"
        >
          <div className="absolute top-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-2xl text-white">
            <h3 className="text-3xl font-black">4.9★</h3>
            <p className="text-sm text-gray-200">Customer Rating</p>
          </div>

          <div className="absolute bottom-60 right-8 bg-orange-600/90 px-6 py-4 rounded-2xl text-white shadow-2xl">
            <h3 className="text-3xl font-black">12K+</h3>
            <p className="text-sm">Cars Serviced</p>
          </div>
          <img
            src={img}
            alt={title}
            className="w-full h-[550px] object-cover"
          />

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white rounded-3xl p-7 shadow-lg border border-orange-100 text-center">
              <FaUserCog className="text-4xl text-orange-500 mx-auto mb-4" />
              <h3 className="text-3xl font-black text-orange-500">35+</h3>
              <p className="text-gray-500">Master Mechanics</p>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg border border-orange-100 text-center">
              <FaCarCrash className="text-4xl text-orange-500 mx-auto mb-4" />
              <h3 className="text-3xl font-black text-orange-500">12,000+</h3>
              <p className="text-gray-500">Vehicles Restored</p>
            </div>

            <div className="bg-white rounded-3xl p-7 shadow-lg border border-orange-100 text-center">
              <FaShieldAlt className="text-4xl text-orange-500 mx-auto mb-4" />
              <h3 className="text-3xl font-black text-orange-500">100%</h3>
              <p className="text-gray-500">Safety Guarantee</p>
            </div>
          </div>
          <div className="md:absolute inset-0 bg-gradient-to-r from-black/90 to-black/20 flex items-end">
            <div className="p-12 text-white sm:mb- md:mb-40">
              <h1 className="text-5xl  md:text-7xl font-black mb-4">{title}</h1>
              <p className="text-2xl font-bold text-orange-500">${price}</p>
            </div>
          </div>
        </motion.div>

        {/* content grid */}
        <div className="grid lg:grid-cols-3 gap-10 mt-14">
          {/* left content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h2 className="text-4xl font-black text-gray-800 mb-6">
              Premium Service Overview
            </h2>

            <p className="text-gray-600 leading-8 text-lg mb-8">
              Our {title.toLowerCase()} package is designed with advanced
              diagnostics, precision repair methods and certified mechanical
              expertise. We ensure every vehicle receives world-class attention
              using modern tools, genuine parts and safety-first servicing.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <div className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100">
                <FaClock className="text-4xl text-orange-500 mb-4" />
                <h3 className="text-2xl font-bold text-black mb-2">
                  Estimated Duration
                </h3>
                <p className="text-gray-500">
                  2 Hours - 5 Hours Professional Work
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100">
                <FaTools className="text-4xl text-orange-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2 text-black">
                  Expert Mechanics
                </h3>
                <p className="text-gray-500">
                  Handled by certified senior technicians
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-black mb-6 text-black">
              What's Included
            </h2>

            <h2 className="text-3xl font-black mt-14 mb-6 text-black">
              How Our Process Works
            </h2>

            <div className="space-y-5">
              {[
                "Vehicle inspection and digital diagnostics",
                "Issue consultation with customer approval",
                "Precision repair using advanced tools",
                "Quality assurance and performance testing",
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <p className="text-lg text-gray-700">{step}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {[
                "Advanced engine and component diagnostics",
                "Premium quality equipment usage",
                "Safety and performance verification",
                "Transparent repair consultation",
                "Post-service quality inspection",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-md"
                >
                  <FaCheckCircle className="text-orange-500 text-2xl" />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right booking panel */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[35px] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-orange-100 h-fit sticky top-28"
          >
            <h2 className="text-3xl font-black mb-6 text-gray-800">
              Why Choose This?
            </h2>

            <div className="space-y-5 mb-8">
              <div className="flex gap-4">
                <FaShieldAlt className="text-orange-500 text-2xl mt-1" />
                <p className="text-gray-600">
                  100% quality guaranteed servicing
                </p>
              </div>

              <div className="flex gap-4">
                <FaShieldAlt className="text-orange-500 text-2xl mt-1" />
                <p className="text-gray-600">
                  Premium genuine repair equipment
                </p>
              </div>

              <div className="flex gap-4">
                <FaShieldAlt className="text-orange-500 text-2xl mt-1" />
                <p className="text-gray-600">
                  Trusted by thousands of customers
                </p>
              </div>
            </div>

            <div className="bg-orange-50 rounded-2xl p-6 mb-8 text-center border border-orange-100">
              <p className="text-gray-500 mb-2">Starting From</p>
              <h2 className="text-5xl font-black text-orange-600">${price}</h2>
            </div>

            <Link to={`/book/${_id}`}>
              <button className="w-full py-5 rounded-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold text-lg hover:scale-105 transition shadow-[0_0_25px_rgba(255,115,0,0.35)] flex justify-center items-center gap-3">
                Book Appointment <FaArrowRight />
              </button>
            </Link>

            <div className="mt-8 bg-black text-white rounded-3xl p-6 text-center">
              <FaPhoneAlt className="mx-auto text-2xl text-orange-500 mb-3" />
              <h3 className="font-bold text-xl mb-2">
                Need Emergency Support?
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Call our 24/7 mechanical hotline instantly.
              </p>
              <a
                href="tel:+8801303757573"
                className="text-orange-400 font-bold"
              >
                +8801303757573
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
