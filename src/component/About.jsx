import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto text-white">
      {/* Title */}
      <div className="mb-12">
        <h2 className="text-4xl font-bold">About Me</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-orange-500 mt-2 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side: Circular Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-orange-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
          <img 
            src="/about-me.png" 
            alt="Saira Bashir" 
            className="relative rounded-full border-4 border-indigo-500/30 p-2 w-full max-w-sm mx-auto shadow-[0_0_20px_rgba(99,102,241,0.3)]"
          />
        </motion.div>

        {/* Right Side: Content */}
        <div className="space-y-6">
          <h3 className="text-3xl font-bold">Computer Science Graduate based in Pakistan</h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            I am a passionate developer specializing in <strong>AI Automations</strong> and 
            <strong> Full-Stack Development</strong>. I bridge the gap between complex AI logic 
            and user-centric applications, building scalable solutions for modern businesses.
          </p>

          {/* Feature Cards - 3 Columns Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {/* Frontend */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-indigo-500/30 hover:border-indigo-500 transition">
              <h4 className="text-indigo-400 font-bold mb-1">Frontend</h4>
              <p className="text-xs text-slate-300">React.js, Tailwind CSS</p>
            </div>
            
            {/* Backend */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-blue-500/30 hover:border-blue-500 transition">
              <h4 className="text-blue-400 font-bold mb-1">Backend</h4>
              <p className="text-xs text-slate-300">Node.js, Express, MySQL, Firebase</p>
            </div>

            {/* AI Automation */}
            <div className="p-4 rounded-xl bg-slate-800/50 border border-orange-500/30 hover:border-orange-500 transition">
              <h4 className="text-orange-400 font-bold mb-1">AI & Automation</h4>
              <p className="text-xs text-slate-300">n8n, Supabase, AI Models</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}