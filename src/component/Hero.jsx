import { motion } from 'framer-motion';

export default function Hero() {
  const text = "Building the Future with AI & Code";

  return (
    <section id="home" className="py-32 px-6 text-center bg-slate-900 min-h-[70vh] flex flex-col justify-center items-center">
      
      {/* Pop-up Name Effect */}
      <motion.h1 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]"
      >
        Saira Bashir
      </motion.h1>
      
      {/* Typing Effect Text */}
      <div className="text-lg md:text-2xl text-indigo-400 font-mono mb-8">
        {text.split("").map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      {/* Social Links & Resume */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="flex gap-6 justify-center"
      >
        <a href="https://github.com/saira-bashir" target="_blank" className="px-6 py-2 border border-indigo-500 rounded-full hover:bg-indigo-500 hover:text-white transition shadow-[0_0_10px_rgba(99,102,241,0.3)]">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/saira-bashir-b4717825b/" target="_blank" className="px-6 py-2 border border-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition shadow-[0_0_10px_rgba(249,115,22,0.3)]">
          LinkedIn
        </a>
        <a href="/Saira_Bashir_CV.pdf" download className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-orange-500 rounded-full text-white font-bold hover:opacity-90 transition shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          Download CV
        </a>
      </motion.div>
    </section>
  );
}