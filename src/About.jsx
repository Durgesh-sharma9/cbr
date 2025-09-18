import { motion } from "framer-motion";

function About() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 px-6 py-12 pt-24 text-white">
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Heading */}
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg text-yellow-300 text-center"
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          About & Benefits
        </motion.h2>

        {/* Intro */}
        <motion.p
          className="text-lg md:text-2xl leading-relaxed text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          Our solution is not just about breed recognition—it’s about{" "}
          <span className="font-semibold text-yellow-300">empowering farmers</span>, 
          strengthening the rural economy, and ensuring{" "}
          <span className="font-semibold text-yellow-300">sustainable livestock management</span>.  
          By combining AI and blockchain, we bring accuracy, transparency, and trust to animal husbandry.
        </motion.p>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {[
            "Accurate breed identification (up to 95%)",
            "Better breeding programs & genetic improvement",
            "Disease tracking & targeted healthcare",
            "Simplified insurance & loans for farmers",
            "Scientific research & conservation of indigenous breeds",
            "Transparency & fraud prevention in cattle trading",
          ].map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg hover:scale-105 transform transition"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2, ease: "easeOut" }}
            >
              <p className="text-lg">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
