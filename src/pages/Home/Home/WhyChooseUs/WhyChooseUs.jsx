import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

import icon1 from "../../../../assets/icons/check.svg";
import icon2 from "../../../../assets/icons/deliveryt.svg";
import icon4 from "../../../../assets/icons/group.svg";
import icon5 from "../../../../assets/icons/person.svg";
import icon6 from "../../../../assets/icons/Wrench.svg";

const features = [
  {
    icon: icon1,
    title: "100% Guarantee",
    desc: "Zero risk service assurance.",
  },
  { icon: icon2, title: "Fast Delivery", desc: "Speed + precision combined." },
  { icon: icon4, title: "Expert Team", desc: "Certified professionals." },
  { icon: icon5, title: "24/7 Support", desc: "Always available assistance." },
  { icon: icon6, title: "Best Equipment", desc: "Next-gen diagnostic tools." },
];

const Counter = ({ end, label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += Math.ceil(end / 40);
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setCount(start);
    }, 30);

    return () => clearInterval(interval);
  }, [end]);

  return (
    <div className="text-center text-white">
      <h2 className="text-4xl font-bold text-orange-500">{count}+</h2>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  );
};

const WhyChooseUs = () => {
  // cursor glow system
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 80 });
  const springY = useSpring(y, { stiffness: 80 });

  const handleMouseMove = (e) => {
    x.set(e.clientX - 200);
    y.set(e.clientY - 200);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative py-28 overflow-hidden bg-black"
    >
      {/* 🌌 cursor glow */}
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        className="absolute w-[400px] h-[400px] bg-orange-500/20 blur-[150px] rounded-full pointer-events-none"
      />

      {/* background orbs */}
      <div className="absolute w-[600px] h-[600px] bg-purple-500/10 blur-[180px] rounded-full top-[-200px] left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-orange-500/10 blur-[160px] rounded-full bottom-[-200px] right-[-200px]" />

      {/* heading */}
      <div className="text-center mb-16">
        <p className="text-orange-500 tracking-[6px] uppercase">
          We Are trustworthy
        </p>

        <h2 className="text-5xl font-bold text-white mt-4">
          Why Clients <span className="text-orange-500">Trust Us</span>
        </h2>
      </div>

      {/* counters */}
      <div className="grid grid-cols-3 max-w-4xl mx-auto mb-20">
        <Counter end={15} label="Years Experience" />
        <Counter end={25000} label="Cars Serviced" />
        <Counter end={12000} label="Happy Clients" />
      </div>

      {/* feature grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto px-4">
        {features.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ scale: 1.1, rotateX: 5 }}
            className="relative group bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-center text-white overflow-hidden"
          >
            {/* glow */}
            <div className="absolute inset-0 bg-orange-500/10 opacity-0 group-hover:opacity-100 blur-2xl transition" />

            {/* icon */}
            <img
              src={item.icon}
              className="w-14 h-14 mx-auto mb-4 group-hover:scale-110 transition"
            />

            {/* title */}
            <h3 className="font-bold mb-2">{item.title}</h3>

            {/* desc */}
            <p className="text-gray-400 text-sm">{item.desc}</p>

            {/* shine sweep */}
            <div className="absolute top-0 left-[-120%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:left-[120%] transition duration-700" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
