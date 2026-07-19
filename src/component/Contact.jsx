import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-white mb-12 text-center">Let's Connect</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left: Contact Info Cards */}
        <div className="space-y-6">
          {[
            { label: "Location", val: "Pakpattan, Pakistan", icon: "📍" },
            { label: "Email", val: "bashirsaira24@gmail.com", icon: "📧" },
            { label: "Phone", val: "+92 3316900527", icon: "📞" },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-slate-800 rounded-2xl border border-indigo-500/30 hover:border-indigo-500 transition-all flex items-center gap-4">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="text-indigo-400 font-bold">{item.label}</p>
                <p className="text-slate-200">{item.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Contact Form */}
        <motion.form 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="p-3 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white" />
            <input type="email" placeholder="Your Email" className="p-3 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white" />
          </div>
          <input type="text" placeholder="Subject" className="w-full p-3 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white" />
          <textarea placeholder="Message" rows="4" className="w-full p-3 bg-slate-900 rounded-lg border border-slate-600 focus:border-indigo-500 outline-none text-white"></textarea>
          
          <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-orange-500 rounded-lg font-bold text-white hover:opacity-90 transition shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            Send Message 🚀
          </button>
        </motion.form>
      </div>
    </section>
  );
}