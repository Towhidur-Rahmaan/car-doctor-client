import { motion } from "framer-motion";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";

const ProductCard = ({ product, index }) => {
  const { name, img, price, rating } = product;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className="group relative bg-white/70 backdrop-blur-xl border border-orange-100 rounded-[30px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_rgba(255,115,0,0.25)] transition-all duration-500"
    >
      {/* wishlist heart */}
      <div className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/90 flex justify-center items-center shadow-md cursor-pointer hover:bg-orange-600 hover:text-white transition">
        <FaHeart />
      </div>

      {/* image */}
      <div className="overflow-hidden h-[250px] relative">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
      </div>

      {/* shine effect */}
      <div className="absolute top-0 left-[-100%] w-full h-full bg-white/10 skew-x-12 group-hover:left-[150%] transition-all duration-1000"></div>

      {/* body */}
      <div className="p-8 relative z-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition">
          {name}
        </h2>

        {/* rating */}
        <div className="flex items-center gap-1 text-orange-500 mb-4">
          {[...Array(Math.floor(rating))].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="ml-2 text-gray-500 text-sm">({rating})</span>
        </div>

        <p className="text-gray-500 leading-7 mb-6">
          Premium original spare part with long durability and guaranteed
          vehicle performance.
        </p>

        <div className="flex items-center justify-between">
          <p className="text-2xl font-black text-orange-600">${price}</p>

          <button className="w-12 h-12 rounded-full bg-orange-600 text-white flex justify-center items-center hover:rotate-12 transition duration-500 cursor-pointer">
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
