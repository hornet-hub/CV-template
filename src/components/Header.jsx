
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Linkedin, Mail, Phone } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex flex-col sm:flex-row items-center justify-between gap-8">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-6"
      >
        <div className="relative">
          <img
            className="rounded-full w-28 h-28 sm:w-32 sm:h-32 border-4 border-gray-700 shadow-md object-cover"
            alt="Foday Bangura"
            src="/bangs28524.png" />
          <span className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-gray-800"></span>
        </div>
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Foday Bangura</h1>
          <p className="mt-1 text-lg sm:text-xl font-medium gradient-text">Algorithm | Cloud | Data | Physics | Matlab | WebDeveloper | AI | Entrepreneur</p>
          <p className="mt-2 text-sm text-gray-400">Limassol, Cyprus</p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex items-center gap-3"
      >
        <a href="https://bangsacademy.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/60 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300">
          <Globe className="w-5 h-5" />
        </a>
        <a href="https://www.linkedin.com/in/foday-bangura-785721b9/" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/60 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300">
          <Linkedin className="w-5 h-5" />
        </a>
        <a href="mailto:fodaybangura@example.com" className="p-3 bg-gray-800/60 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300">
          <Mail className="w-5 h-5" />
        </a>
        <a href="tel:+35794401613" className="p-3 bg-gray-800/60 rounded-full hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300" title="+357 94 401613">
          <Phone className="w-5 h-5" />
        </a>
      </motion.div>
    </header>
  );
};

export default Header;
