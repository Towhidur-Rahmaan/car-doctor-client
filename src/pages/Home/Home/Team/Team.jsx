import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import img1 from "../../../../assets/images/team/1.jpg";
import img2 from "../../../../assets/images/team/2.jpg";
import img3 from "../../../../assets/images/team/3.jpg";
import img4 from "../../../../assets/images/team/4.jpg";
import img5 from "../../../../assets/images/team/5.jpg";

const Team = () => {
  const members = [
    { img: img1, name: "James Anderson", role: "Engine Specialist" },
    { img: img2, name: "Michael Carter", role: "Transmission Expert" },
    { img: img3, name: "Daniel Brooks", role: "Electrical Technician" },
    { img: img4, name: "Ryan Mitchell", role: "Body Repair Master" },
    { img: img5, name: "Ethan Walker", role: "Diagnostic Engineer" },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % members.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getIndex = (index) => (index + members.length) % members.length;

  return (
    <div className="relative max-w-[1450px] mx-auto mt-40 px-4 overflow-hidden">
      {/* background energy balls */}
      <div className="absolute w-[500px] h-[500px] bg-orange-500/20 blur-[180px] rounded-full -top-20 left-10 animate-pulse"></div>
      <div className="absolute w-[500px] h-[500px] bg-orange-700/20 blur-[180px] rounded-full bottom-0 right-10 animate-pulse"></div>

      {/* floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <span
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 4}s`,
            }}
          ></span>
        ))}
      </div>

      {/* heading */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-24 relative z-20"
      >
        <p className="text-orange-500 tracking-[6px] uppercase font-bold mb-3">
          Team Apocalypse
        </p>
        <h2 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-orange-400 to-white bg-clip-text text-transparent">
          Meet The Master Mechanics
        </h2>
        <p className="max-w-2xl mx-auto mt-5 text-gray-500">
          Built with experience, precision, and futuristic diagnostics to keep
          every vehicle running at peak perfection.
        </p>
      </motion.div>

      {/* slider */}
      <div className="flex justify-center items-center gap-8 relative h-[560px]">
        {[-1, 0, 1].map((offset) => {
          const index = getIndex(active + offset);
          const member = members[index];
          const isCenter = offset === 0;

          return (
            <motion.div
              key={index}
              animate={{
                scale: isCenter ? 1 : 0.8,
                opacity: isCenter ? 1 : 0.45,
                y: isCenter ? 0 : 30,
              }}
              transition={{ duration: 0.8 }}
              className={`${isCenter ? "z-20" : "z-10"}`}
            >
              <Tilt
                glareEnable={true}
                glareMaxOpacity={0.35}
                scale={1.02}
                tiltMaxAngleX={12}
                tiltMaxAngleY={12}
              >
                <div
                  className={`relative rounded-[35px] overflow-hidden group border border-orange-400/20
                  ${
                    isCenter
                      ? "w-[430px] h-[520px] shadow-[0_0_60px_rgba(255,115,0,0.4)]"
                      : "w-[300px] h-[400px] shadow-[0_0_30px_rgba(255,115,0,0.15)]"
                  }`}
                >
                  {/* rotating glow ring */}
                  {isCenter && (
                    <div className="absolute -inset-5 rounded-[40px] border-2 border-orange-500/30 animate-spin-slow z-0"></div>
                  )}

                  {/* holographic shine */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 z-20"></div>

                  <img
                    src={member.img}
                    className="w-full h-full object-cover group-hover:scale-110 duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent"></div>

                  {/* social */}
                  <div className="absolute top-6 right-6 flex flex-col gap-3 opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 duration-500 z-20">
                    <div className="bg-orange-500 p-3 rounded-full text-white">
                      <FaFacebookF />
                    </div>
                    <div className="bg-orange-500 p-3 rounded-full text-white">
                      <FaTwitter />
                    </div>
                    <div className="bg-orange-500 p-3 rounded-full text-white">
                      <FaInstagram />
                    </div>
                    <div className="bg-orange-500 p-3 rounded-full text-white">
                      <FaLinkedinIn />
                    </div>
                  </div>

                  {/* info */}
                  <div className="absolute bottom-8 left-8 z-20">
                    <motion.h2
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                      className="text-3xl font-bold text-white"
                    >
                      {member.name}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="text-orange-400 font-semibold mt-2"
                    >
                      {member.role}
                    </motion.p>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          );
        })}
      </div>

      {/* dots */}
      <div className="flex justify-center gap-3 mt-10">
        {members.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`w-4 h-4 rounded-full transition-all duration-500 ${
              active === index
                ? "bg-orange-500 scale-125 shadow-[0_0_20px_orange]"
                : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Team;
