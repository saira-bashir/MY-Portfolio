import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-slate-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-10">Education</h2>
        
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="p-8 bg-slate-800/50 rounded-2xl border border-indigo-500/30 hover:border-indigo-500 transition-all shadow-[0_0_15px_rgba(99,102,241,0.15)]"
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
            <div>
              <h3 className="text-2xl font-bold text-white">BS in Computer Science</h3>
              <p className="text-indigo-400 font-semibold mt-1">COMSATS University Islamabad, Sahiwal Campus</p>
            </div>
            <span className="text-orange-500 font-bold bg-orange-500/10 px-4 py-1 rounded-full mt-2 md:mt-0 self-start">
              2022 - 2026
            </span>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-700">
            <p className="text-slate-300 font-medium">
              CGPA: <span className="text-white font-bold">2.84 / 4.0</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}