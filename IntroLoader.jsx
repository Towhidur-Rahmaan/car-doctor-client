import { motion } from "framer-motion";

const IntroLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed inset-0 bg-black flex items-center justify-center z-[10000] pointer-events-none"
    >
      <motion.h1
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1.2, opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="text-5xl md:text-7xl font-black text-orange-500 tracking-[8px]"
      >
        CAR DOCTOR
      </motion.h1>
    </motion.div>
  );
};

export default IntroLoader;
