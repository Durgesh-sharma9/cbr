import { motion } from "framer-motion";

function Problem() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 px-6 py-12 pt-24 text-white">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Heading */}
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg text-center"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Problem Statement
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-lg md:text-2xl leading-relaxed max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          In India, cattle and buffaloes form the backbone of rural livelihoods,
          yet{" "}
          <span className="font-semibold text-yellow-300">
            identifying breeds accurately
          </span>{" "}
          remains a huge challenge. Fraud in cattle trading, poor tracking of
          <span className="font-semibold text-yellow-300">
            {" "}vaccination records
          </span>
          , and lack of reliable{" "}
          <span className="font-semibold text-yellow-300">breed lineage data</span>{" "}
          hinder farmers, veterinarians, and government programs.
        </motion.p>

        {/* Key Points */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          <motion.div
            className="space-y-4 bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-yellow-300">Current Issues</h3>
            <ul className="list-disc list-inside text-lg space-y-2">
              <li>Lack of traceability in cattle trade</li>
              <li>Fraudulent breed certification</li>
              <li>No unified system for medical history</li>
              <li>Difficulties in selecting pure breeds</li>
            </ul>
          </motion.div>

          <motion.div
            className="space-y-4 bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-yellow-300">Why It Matters</h3>
            <ul className="list-disc list-inside text-lg space-y-2">
              <li>Ensures fair and transparent cattle trade</li>
              <li>Helps veterinarians track vaccination & diseases</li>
              <li>Boosts rural economy through better breeding</li>
              <li>Preserves indigenous breeds scientifically</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Problem;
