import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FaStar } from "react-icons/fa";

const ProductsShowroom = () => {
  const [products, setProducts] = useState([]);
  const containerRef = useRef();

  // drag control
  const x = useMotionValue(0);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <section className="relative py-32 overflow-hidden bg-black">
      {/* 🌌 background universe */}
      <div className="absolute w-[600px] h-[600px] bg-orange-500/20 blur-[180px] rounded-full top-0 left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[160px] rounded-full bottom-0 right-[-200px]" />

      {/* heading */}
      <div className="text-center mb-16">
        <p className="text-orange-500 tracking-[6px] uppercase">
          Elite Garage Universe
        </p>
        <h2 className="text-5xl font-bold text-white mt-4">
          Ultimate <span className="text-orange-500">Showroom</span>
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Drag, explore and experience premium automotive parts like a real
          luxury showroom.
        </p>
      </div>

      {/* SHOWROOM TRACK */}
      <div
        ref={containerRef}
        className="flex gap-10 px-20 cursor-grab active:cursor-grabbing"
      >
        {products.map((product, index) => {
          return (
            <motion.div
              key={index}
              drag="x"
              dragConstraints={containerRef}
              style={{ x }}
              whileHover={{ scale: 1.08, rotateY: 10 }}
              className="min-w-[350px] bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative group"
            >
              {/* glow border */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-orange-500/20 blur-2xl transition" />

              {/* image */}
              <div className="overflow-hidden">
                <img
                  src={product.img}
                  className="h-56 w-full object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              {/* content */}
              <div className="p-6 text-white">
                <h3 className="text-xl font-bold">{product.name}</h3>

                {/* stars */}
                <div className="flex gap-1 text-orange-400 mt-2 mb-3">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                <p className="text-gray-400 text-sm mb-4">
                  Premium engineered automotive component built for extreme
                  performance.
                </p>

                <div className="flex justify-between items-center">
                  <p className="text-2xl font-bold text-orange-500">
                    ${product.price}
                  </p>

                  <button className="px-4 py-2 bg-orange-600 rounded-full hover:bg-orange-700 shadow-[0_0_25px_rgba(255,120,0,0.4)]">
                    Buy
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* hint */}
      <p className="text-center text-gray-500 mt-12">
        ← Drag left or right to explore showroom →
      </p>
    </section>
  );
};

export default ProductsShowroom;
