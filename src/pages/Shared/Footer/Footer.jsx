import logo from "../../../assets/logo.svg";
import { FaFacebook, FaInstagram, FaTwitter, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-32 text-white overflow-hidden">
      {/* 🌌 BACKGROUND ENERGY */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500/20 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[160px]" />
      </div>

      {/* MAIN FOOTER BOX */}
      <div className="relative max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* BRAND */}
          <div className="space-y-4">
            <img src={logo} className="h-12" alt="logo" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium automotive service with futuristic diagnostic technology
              and trusted engineering excellence.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-4 text-orange-400">
              <FaFacebook className="hover:scale-125 transition" />
              <FaInstagram className="hover:scale-125 transition" />
              <FaTwitter className="hover:scale-125 transition" />
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition cursor-pointer">
                Engine Repair
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Diagnostics
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Body Work
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Painting
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-white transition cursor-pointer">
                About Us
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Careers
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Blog
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-orange-500">Contact</h3>

            <div className="space-y-3 text-gray-400 text-sm">
              <p className="flex items-center gap-2">
                <FaPhoneAlt className="text-orange-500" />
                +880 1303 757573
              </p>
              <p>Dhaka, Bangladesh</p>
              <p>support@car doctor.com</p>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent my-10" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Car Doctor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
