
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Linkedin, Mail, Github, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <motion.footer 
        className="text-center mt-24 py-8 border-t border-gray-800"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
    >
        <p className="text-gray-400 text-sm">Designed & Built by Foday Bangura</p>
        <div className="flex justify-center gap-4 mt-4">
            <a href="https://bangsacademy.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/foday-bangura-785721b9/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
            </a>
            <a href="tel:+35794401613" className="text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5" />
            </a>
            <a href="mailto:foday@bangsacademy.com" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
            </a>
            <a href="https://github.com/fodbangs001" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
            </a>
        </div>
        <p className="text-xs text-gray-500 mt-4">&copy; {new Date().getFullYear()} Foday Bangura. All Rights Reserved.</p>
    </motion.footer>
  );
};

export default Footer;
