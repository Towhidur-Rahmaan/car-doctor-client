import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const ReviewHologram = () => {
  const [reviews, setReviews] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/reviews`)
      .then((res) => res.json())
      .then((data) => setReviews(data));
  }, []);

  useEffect(() => {
    if (reviews.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [reviews]);

  return (
    <section className="relative h-[700px] flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute w-[600px] h-[600px] bg-orange-500/20 blur-[180px] rounded-full" />
      <div className="absolute w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full bottom-[-100px] right-[-100px]" />
      <div className="absolute w-full h-[2px] bg-orange-500/30 animate-pulse top-1/2" />

      <div className="absolute top-10 text-center text-white">
        <p className="text-orange-500 tracking-[6px] uppercase">
          Hologram Review System
        </p>
        <h2 className="text-4xl font-bold mt-2">
          Customer Experience{" "}
          <span className="text-orange-500">Projection</span>
        </h2>
      </div>

      <motion.div
        animate={{
          rotateY: index * -90,
        }}
        transition={{ duration: 1 }}
        className="relative w-[350px] h-[220px] [transform-style:preserve-3d]"
      >
        {reviews.map((r, i) => (
          <div
            key={i}
            className="absolute w-full h-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-white shadow-2xl"
            style={{
              transform: `rotateY(${i * 90}deg) translateZ(200px)`,
            }}
          >
            <div className="absolute inset-0 bg-orange-500/10 blur-2xl opacity-40 rounded-3xl" />

            <div className="flex gap-1 text-orange-400 mb-3">
              {Array.from({ length: parseInt(r.rating) }).map((_, idx) => (
                <FaStar key={idx} />
              ))}
            </div>

            <p className="text-sm text-gray-200 mb-4">"{r.message}"</p>

            <h3 className="font-bold">{r.name}</h3>
            <p className="text-gray-400 text-sm">{r.email}</p>
          </div>
        ))}
      </motion.div>

      <div className="absolute bottom-10 flex gap-3">
        {reviews.map((r, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`transition-all duration-300 rounded-full ${
              i === index ? "w-10 h-3 bg-orange-500" : "w-3 h-3 bg-gray-600"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default ReviewHologram;
