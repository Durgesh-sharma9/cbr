import { motion } from "framer-motion";

function Solution() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 px-6 py-12 pt-24 text-white">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Heading */}
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg text-yellow-300 text-center"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Proposed Solution
        </motion.h2>

        {/* Intro */}
        <motion.p
          className="text-lg md:text-2xl leading-relaxed text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          To solve the problem, we propose a{" "}
          <span className="font-semibold text-yellow-300">multi-layered digital system</span> 
          that combines deep learning, biometric recognition, blockchain, and a farmer-friendly mobile app. 
          This ensures <span className="font-semibold">accuracy, security, and accessibility</span> across India.
        </motion.p>

        {/* Key Solutions */}
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-yellow-300">Core Technology</h3>
            <ul className="list-disc list-inside text-lg space-y-2">
              <li>Biometric recognition using muzzle prints + CNN models</li>
              <li>Advanced image feature-matching algorithms</li>
              <li>Digital livestock profile stored in secure database</li>
            </ul>
          </motion.div>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-yellow-300">Farmer-Centric Tools</h3>
            <ul className="list-disc list-inside text-lg space-y-2">
              <li>Offline-first mobile app for farmers</li>
              <li>Instant breed + unique cattle ID recognition</li>
              <li>Cloud sync when internet is available</li>
              <li>Blockchain ledger for fraud-proof cattle records</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Solution;
