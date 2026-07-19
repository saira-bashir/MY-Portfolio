import { motion } from "framer-motion";

export default function Navbar() {
  // Education ko links array mein add kar diya
  const links = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-indigo-500/20 py-4"
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-white cursor-pointer">
          Saira<span className="text-indigo-500">.</span>
        </div>

        <div className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-gray-300 hover:text-indigo-400 transition-colors duration-300 text-sm font-medium"
            >
              {link}
            </a>
          ))}
          <a href="#contact" className="px-5 py-2 bg-indigo-600 rounded-full hover:bg-indigo-700 transition shadow-[0_0_10px_rgba(79,70,229,0.5)]">
            Hire Me
          </a>
        </div>
      </div>
    </motion.nav>
  );
}