import React from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className=" border-gray-200 py-6 px-4 md:px-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo + Name */}
        <div className="flex items-center gap-2 text-xl font-semibold text-blue-600">
          <span className="text-2xl">🩺</span>
          <span>AI Health Assist</span>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center gap-6 text-gray-600 text-sm font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#" className="hover:text-blue-600 transition">About</a>
          <a href="#" className="hover:text-blue-600 transition">Services</a>
          <a href="#" className="hover:text-blue-600 transition">Login</a>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-4 text-gray-500">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Github className="w-5 h-5 text-black hover:text-black transition" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <Twitter className="w-5 h-5 hover:text-blue-400 transition" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Instagram className="w-5 h-5 hover:text-pink-500 transition" />
          </a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-gray-400 text-xs mt-6">
        © 2025 AI Health Assist — All rights reserved · Built by <span className="text-blue-600 font-medium">@subbu</span>
      </div>
    </motion.footer>
  );
};

export default Footer;
