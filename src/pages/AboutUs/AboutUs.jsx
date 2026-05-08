import { motion } from "framer-motion";
import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import person from "../../assets/images/about_us/person.jpg";
import parts from "../../assets/images/about_us/parts.jpg";

const AboutUs = () => {
  return (
    <section className="relative flex justify-center items-center max-w-[1320px] mx-auto py-16 md:py-28 px-3 sm:px-4 md:px-8 text-white overflow-hidden">
      {/* background blur */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-600/10 rounded-full blur-[150px]"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16items-center relative z-10">
        {/* LEFT IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          {/* main image */}
          <img
            src={person}
            className="w-full md:w-[80%] rounded-3xl object-cover shadow-[0_0_40px_rgba(255,115,0,0.15)]"
          />

          {/* second image */}
          <img
            src={parts}
            className="
w-[38%] md:w-[42%]
rounded-2xl
absolute
bottom-4
right-4
md:bottom-6
md:right-8
border-[5px] md:border-[8px]
border-[#111]
shadow-[0_0_30px_rgba(255,115,0,0.2)]
hover:scale-105
transition
duration-500
"
          />

          {/* floating badge */}
          <div
            className="
absolute
top-4
right-4
md:top-8
md:right-16
backdrop-blur-xl
bg-white/10
border border-white/10
rounded-2xl
px-4 py-3
md:px-6 md:py-5
shadow-[0_0_25px_rgba(255,115,0,0.2)]
"
          >
            <h2 className="text-4xl font-bold text-orange-500">15+</h2>
            <p className="text-sm">Years of Experience</p>
          </div>

          {/* small glow card */}
          <div
            className="
absolute
bottom-4
left-4
md:bottom-10
md:left-10
backdrop-blur-xl
bg-white/10
border border-white/10
rounded-2xl
px-4 py-3
md:px-6 md:py-4
shadow-[0_0_25px_rgba(255,115,0,0.15)]
"
          >
            <p className="text-orange-400 font-semibold">Certified Experts</p>
          </div>
        </motion.div>

        {/* RIGHT CONTENT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[6px] text-orange-500 font-semibold mb-4">
            About Our Company
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-6">
            We Are Qualified & Experienced In This Field
          </h2>

          <div className="w-24 h-1 bg-orange-500 rounded-full mb-8"></div>

          <p className="text-gray-300 text-lg leading-8 mb-6">
            We are a team of highly experienced automotive professionals
            dedicated to providing luxury level maintenance, repair and
            diagnostics for all categories of vehicles using modern workshop
            technology.
          </p>

          <p className="text-gray-400 leading-8 mb-8">
            Customer trust, service precision and long term performance are the
            foundations of our workshop. Every repair is handled with premium
            care, transparency and responsibility.
          </p>

          {/* checklist */}
          <div className="space-y-3 md:space-y-4 mb-8 md:mb-10">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-orange-500" />
              <span>Advanced Engine Diagnostics & Repair</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-orange-500" />
              <span>100% Genuine Spare Parts Support</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-orange-500" />
              <span>24/7 Emergency Customer Assistance</span>
            </div>
          </div>

          {/* stats row */}
          <div className="flex flex-wrap gap-6 mb-10">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 px-6 py-5 rounded-2xl">
              <h3 className="text-3xl font-bold text-orange-500">25K+</h3>
              <p className="text-sm text-gray-300">Cars Repaired</p>
            </div>

            <div className="backdrop-blur-xl bg-white/5 border border-white/10 px-6 py-5 rounded-2xl">
              <h3 className="text-3xl font-bold text-orange-500">99%</h3>
              <p className="text-sm text-gray-300">Client Satisfaction</p>
            </div>
          </div>

          {/* button */}
          <button className="btn bg-orange-600 hover:bg-orange-700 border-none text-white rounded-full px-8 shadow-[0_0_25px_rgba(255,115,0,0.4)]">
            Learn More <FaArrowRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
