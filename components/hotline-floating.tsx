"use client";

import { IoLogoWhatsapp } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";

const HotlineFloating = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-4">
      {/* Telephone Hotline */}
      <a
        href="tel:+628979138135"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition animate-bounce"
      >
        <FaPhoneAlt className="w-6 h-6" />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/628979138135"
        target="_blank"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700 transition"
      >
        <IoLogoWhatsapp className="w-7 h-7" />
      </a>

      
    </div>
  );
};

export default HotlineFloating;