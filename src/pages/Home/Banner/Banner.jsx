import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaPlay,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaStar,
  FaCarSide,
} from "react-icons/fa";

import img1 from "../../../assets/images/banner/1.jpg";
import img2 from "../../../assets/images/banner/2.jpg";
import img3 from "../../../assets/images/banner/3.jpg";
import img4 from "../../../assets/images/banner/4.jpg";
import img5 from "../../../assets/images/banner/5.jpg";
import img6 from "../../../assets/images/banner/6.jpg";

const slides = [
  {
    img: img1,
    title1: "Affordable Price For",
    title2: "Luxury Car Servicing",
    desc: "Professional automotive care with premium maintenance, diagnostics and elite repair craftsmanship.",
  },
  {
    img: img2,
    title1: "Premium",
    title2: "Mechanical Expertise",
    desc: "Certified mechanics delivering world class repair solutions for every category of vehicle.",
  },
  {
    img: img3,
    title1: "Trusted",
    title2: "Engine Performance Care",
    desc: "We make your vehicle stronger, safer, faster and smoother than ever before.",
  },
  {
    img: img4,
    title1: "Luxury",
    title2: "Auto Repair Experience",
    desc: "A next generation workshop atmosphere with premium customer comfort.",
  },
  {
    img: img5,
    title1: "Fast Reliable",
    title2: "Car Solutions",
    desc: "Quick turnaround, transparent pricing and unmatched service precision.",
  },
  {
    img: img6,
    title1: "Drive With",
    title2: "Total Confidence",
    desc: "Your safety and performance remain our top commitment in every package.",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const [liveBookings, setLiveBookings] = useState(12480);
  const [speed, setSpeed] = useState(72);

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setProgress(0);
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  useEffect(() => {
    const prog = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
    }, 100);
    return () => clearInterval(prog);
  }, [current]);

  useEffect(() => {
    const live = setInterval(() => {
      setLiveBookings((prev) => prev + Math.floor(Math.random() * 2));
      setSpeed(65 + Math.floor(Math.random() * 20));
    }, 2000);

    return () => clearInterval(live);
  }, []);

  const handleMouseMove = (e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 25,
      y: (e.clientY / window.innerHeight - 0.5) * 25,
    });
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  return (
    <section
      onMouseMove={window.innerWidth > 768 ? handleMouseMove : undefined}
      className="relative max-w-[1450px] min-h-[650px] md:min-h-[760px] lg:min-h-[860px] mx-auto mt-10 rounded-[45px] overflow-hidden border border-orange-500/10 shadow-[0_30px_150px_rgba(255,115,0,0.25)]"
    >
      {/* orange ambient glows */}
      <div className="absolute -top-20 -left-20 w-[450px] h-[450px] bg-orange-500/20 rounded-full blur-[180px] animate-pulse z-10"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[200px] animate-pulse z-10"></div>

      {/* rotating mechanical ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute right-20 top-20 w-48 h-48 rounded-full border border-orange-500/20 z-20"
      ></motion.div>

      {/* scan line */}
      <motion.div
        animate={{ x: ["-100%", "150%"] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-0 left-0 w-40 h-full bg-white/5 blur-2xl rotate-12 z-20"
      ></motion.div>

      {/* particles */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -120, 0],
              opacity: [0.1, 1, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
            }}
            className="absolute w-2 h-2 bg-orange-500 rounded-full blur-sm"
            style={{
              left: `${(i * 7) % 100}%`,
              bottom: `${(i * 9) % 70}%`,
            }}
          ></motion.span>
        ))}
      </div>

      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
        className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-white/5 blur-[100px] z-20"
      ></motion.div>

      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            x: ["-20%", "120%"],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 6 + i * 2,
            repeat: Infinity,
            delay: i * 1.5,
          }}
          className="absolute top-[20%] w-40 h-[2px] bg-orange-400/30 blur-sm rotate-12 z-20"
          style={{
            top: `${20 + i * 15}%`,
          }}
        ></motion.div>
      ))}

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.14 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <motion.img
            src={slides[current].img}
            animate={{
              scale: 1.08,
              x: mouse.x,
              y: mouse.y,
            }}
            transition={{ duration: 8 }}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/35 flex items-center">
            <div className="max-w-4xl px-4 sm:px-6 md:px-10 lg:ml-20 z-30 text-white">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="uppercase tracking-[8px] text-orange-500 mb-5"
              >
                Premium Auto Workshop
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-8xl font-black leading-tight drop-shadow-2xl"
              >
                {slides[current].title1.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="inline-block mr-4"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-orange-500 mb-8 leading-tight drop-shadow-2xl">
                {slides[current].title2.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.18 }}
                    className="inline-block mr-4"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 max-w-2xl text-sm sm:text-base md:text-lg mb-8"
              >
                {slides[current].desc}
              </motion.p>

              <div className="flex flex-wrap gap-6 mb-10 text-sm md:text-base">
                <div className="flex items-center gap-2 text-green-400">
                  <FaCheckCircle />
                  Certified Mechanics
                </div>

                <div className="flex items-center gap-2 text-green-400">
                  <FaCheckCircle />
                  Genuine Parts Guarantee
                </div>

                <div className="flex items-center gap-2 text-green-400">
                  <FaCheckCircle />
                  24/7 Support Ready
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                <button className="relative overflow-hidden btn bg-orange-600 hover:bg-orange-700 border-none text-white rounded-full px-8 shadow-[0_0_40px_rgba(255,115,0,0.45)]">
                  <span className="absolute inset-0 bg-white/20 skew-x-12 translate-x-[-150%] hover:translate-x-[250%] transition duration-1000"></span>
                  Discover More <FaArrowRight />
                </button>

                <button className="btn btn-outline border-white text-white hover:bg-white hover:text-black rounded-full px-8">
                  <FaPlay /> Watch Video
                </button>
              </div>
            </div>

            {/* right floating glass card */}
            <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-30 space-y-5">
              <div className="backdrop-blur-2xl bg-white/10 border border-white/10 px-10 py-8 rounded-[30px] text-white shadow-[0_0_40px_rgba(255,115,0,0.2)]">
                <h2 className="text-6xl font-black text-orange-500">25K+</h2>
                <p>Trusted Drivers Worldwide</p>
              </div>

              <div className="backdrop-blur-2xl bg-black/40 border border-white/10 px-8 py-6 rounded-[25px] text-white">
                <div className="flex text-orange-400 gap-1 mb-2">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <p className="font-bold text-lg">4.9/5 Average Rating</p>
                <p className="text-sm text-gray-300">
                  From 12,000+ happy customers
                </p>
              </div>
            </div>

            <div className="hidden md:block absolute right-4 lg:right-24 bottom-24 z-20">
              <div className="relative w-[150px] h-[150px] md:w-[190px] md:h-[190px] lg:w-[230px] lg:h-[230px]rounded-full border-[10px] border-white/10 flex items-center justify-center backdrop-blur-xl bg-black/30 shadow-[0_0_40px_rgba(255,115,0,0.2)]">
                {/* glowing rotating ring */}

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-orange-500/40"
                ></motion.div>

                {/* inner content */}
                <div className="text-center text-white z-10">
                  <FaCarSide className="mx-auto text-xl md:text-2xl text-orange-500 mb-2" />
                  <h2 className="text-3xl md:text-5xl font-black text-orange-500">
                    {speed}%
                  </h2>
                  <p className="text-[10px] md:text-xs tracking-[2px] uppercase text-gray-300">
                    Service Efficiency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 w-full z-40 py-4 px-4 md:px-10 hidden md:flex flex-wrap gap-6 justify-between text-white">
        <div>
          <h3 className="text-2xl font-black text-orange-500">35+</h3>
          <p className="text-sm text-gray-300">Master Technicians</p>
        </div>

        <div>
          <h3 className="text-2xl font-black text-orange-500">12K+</h3>
          <p className="text-sm text-gray-300">Vehicles Restored</p>
        </div>

        <div>
          <h3 className="text-2xl font-black text-orange-500">98%</h3>
          <p className="text-sm text-gray-300">Repeat Customers</p>
        </div>

        <div>
          <h3 className="text-2xl font-black text-orange-500">24/7</h3>
          <p className="text-sm text-gray-300">Roadside Support</p>
        </div>
      </div>

      {/* arrows */}
      <div className="absolute bottom-5 right-5 md:bottom-8 md:right-8 flex gap-3 md:gap-4 z-50">
        <button
          onClick={prevSlide}
          className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-orange-600"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={nextSlide}
          className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-orange-600"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* progress bar */}
      <div
        className="absolute top-0 left-0 h-1 bg-orange-500 z-50"
        style={{ width: `${progress}%` }}
      ></div>
    </section>
  );
};

export default Banner;
