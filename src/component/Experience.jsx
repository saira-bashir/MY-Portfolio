import { motion } from "framer-motion";

export default function Experience() {
  const jobs = [
    { 
      role: "AI Automation Freelancer", 
      company: "Self-Employed", 
      duration: "2026 - Present" 
    },
    { 
      role: "Web Development Intern", 
      company: "COMSATS Software House", 
      duration: "2024" 
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-white text-center">Professional Experience</h2>
      
      <div className="space-y-8">
        {jobs.map((job, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            key={i}
            className="p-6 bg-slate-800/50 rounded-2xl border-l-4 border-indigo-500 hover:border-orange-500 transition-all duration-500 shadow-[0_0_15px_rgba(99,102,241,0.1)] hover:shadow-[0_0_20px_rgba(249,115,22,0.2)]"
          >
            <h3 className="text-xl font-bold text-white">{job.role}</h3>
            <p className="text-indigo-400 font-semibold">{job.company}</p>
            <p className="text-orange-400 text-sm mt-1 font-mono">{job.duration}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}