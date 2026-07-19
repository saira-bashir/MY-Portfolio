import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
    { cat: "Languages", items: ["C++", "C#", "Python", "JavaScript", "R"] },
    { cat: "Frontend", items: ["HTML", "CSS", "Tailwind", "Bootstrap", "React.js"] },
    { cat: "Backend & DB", items: ["Node.js", "MySQL", "Firebase", "Supabase", "RESTful APIs"] },
    { cat: "Tools & AI", items: ["n8n", "Zapiar","GitHub", "Flutter", "AI Automation"] }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-slate-900 text-white">
      <h2 className="text-4xl font-bold text-center mb-16">Technical Skills</h2>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skills.map((category, index) => (
          <div key={index} className="bg-slate-800/50 p-6 rounded-3xl border border-indigo-500/20 hover:border-indigo-500 transition-all">
            <h3 className="text-xl font-bold text-indigo-400 mb-6">{category.cat}</h3>
            <div className="flex flex-wrap gap-3">
              {category.items.map((skill) => (
                <motion.span 
                  whileHover={{ scale: 1.1, backgroundColor: "#4f46e5" }}
                  key={skill}
                  className="px-3 py-1 bg-slate-700/50 rounded-full text-sm border border-slate-600 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}