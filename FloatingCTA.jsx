import { FaPhone } from "react-icons/fa";

const FloatingCTA = () => {
  return (
    <a
      href="tel:+8801303757573"
      className="
        fixed bottom-6 right-6
        z-[99999]
        bg-orange-600
        text-white
        w-16 h-16
        flex items-center justify-center
        rounded-full
        shadow-[0_0_25px_rgba(255,115,0,0.8)]
        border-2 border-white/30
        hover:scale-110
        transition-all duration-300
        animate-pulse
      "
    >
      <FaPhone className="text-xl" />
    </a>
  );
};

export default FloatingCTA;
