import { motion } from 'framer-motion';

export default function Projects() {
  const projects = [
    { 
      title: "Health Hub ", 
      desc: "An AI-powered clinical nutrition ecosystem featuring multi-track predictive health screening (Anemia, Vitamin D, Type 2 Diabetes) and generative meal planning.",
      image: "/health-hub.png", 
      tech: ["React 18", "FastAPI (Python)", "Firebase Firestore", "XGBoost", "Llama 3.3"] 
    },
    { 
      title: "AI-Powered Content Engine", 
      desc: "Automated social media engine using n8n and OpenAI for streamlined content workflows.",
      image: "/content-engine.png",
      tech: ["n8n", "Ollama", "Webhook"] 
    },
    { 
      title: "Smart Lead Analysis", 
      desc: "Integrated lead management system using Supabase to prioritize and analyze sales leads.",
      image: "/lead-project.png",
      tech: ["AI Model", "Supabase", "Webhook", "n8n"]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">Featured Projects</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((p, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -10 }}
            className="p-6 bg-slate-800 rounded-3xl shadow-xl border border-slate-700 hover:border-indigo-500 transition-all flex flex-col"
          >
            {/* Image Section */}
            {p.image && (
              <div className="mb-6 overflow-hidden rounded-xl h-48 border border-slate-700">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <h3 className="text-2xl font-bold mb-3 text-indigo-400">{p.title}</h3>
            <p className="text-slate-300 mb-6 flex-grow">{p.desc}</p>
            
            <div className="flex flex-wrap gap-2">
              {p.tech.map(t => (
                <span key={t} className="px-3 py-1 bg-indigo-900/50 text-indigo-200 text-xs font-medium rounded-full border border-indigo-500/30">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}