function Body() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
      {/* Problem */}
      <section id="problem">
        <h2 className="text-2xl font-bold mb-3">Problem Statement</h2>
        <p>
          Image-based breed recognition on cattle and buffaloes of India to ensure 
          traceability, prevent fraud, and improve veterinary & breeding programs.
        </p>
      </section>

      {/* Solution */}
      <section id="solution">
        <h2 className="text-2xl font-bold mb-3">Proposed Solution</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Biometric recognition using muzzle prints + deep learning (CNN).</li>
          <li>Digital livestock profile with unique cattle ID.</li>
          <li>Farmer mobile app with offline-first capability.</li>
          <li>Blockchain integration for secure cattle records.</li>
        </ul>
      </section>

      {/* Approach */}
      <section id="approach">
        <h2 className="text-2xl font-bold mb-3">Technical Approach</h2>
        <p>
          Mobile app prototype for instant breed + ID, dashboard for cattle history, 
          and blockchain for secure transactions.
        </p>
      </section>

      {/* Benefits */}
      <section id="benefits">
        <h2 className="text-2xl font-bold mb-3">Impacts & Benefits</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Accurate breed identification (up to 95%).</li>
          <li>Better breeding programs and disease tracking.</li>
          <li>Insurance, loans, and rural farmer support.</li>
          <li>Scientific research & conservation of indigenous breeds.</li>
        </ul>
      </section>
    </div>
  );
}
export default Body;
