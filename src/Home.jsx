import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import * as tf from "@tensorflow/tfjs";

export default function Home() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [descriptions, setDescriptions] = useState({});
  const [referenceImages, setReferenceImages] = useState({});

  // Load descriptions.json
  useEffect(() => {
    fetch("/descriptions.json")
      .then((res) => res.json())
      .then((data) => {
        setDescriptions(data);
        // preload reference images from public folder
        Object.keys(data).forEach((fileName) => {
          const img = new Image();
          img.src = "/" + fileName; // e.g. /cow1.webp
          img.onload = () => {
            setReferenceImages((prev) => ({ ...prev, [fileName]: img }));
          };
        });
      });
  }, []);

  // Convert image to tensor
  const imageToTensor = (img) => {
    return tf.browser
      .fromPixels(img)
      .resizeNearestNeighbor([64, 64]) // smaller = faster
      .toFloat()
      .div(255.0)
      .flatten(); // flatten to 1D
  };

  // Compare similarity
  const cosineSimilarity = (a, b) => {
    const dotProduct = a.dot(b).dataSync()[0];
    const normA = a.norm().dataSync()[0];
    const normB = b.norm().dataSync()[0];
    return dotProduct / (normA * normB);
  };

  const handleFile = (file) => {
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setLoading(true);
    setResult(null);

    const uploadedImg = new Image();
    uploadedImg.src = URL.createObjectURL(file);

    uploadedImg.onload = () => {
      const uploadedTensor = imageToTensor(uploadedImg);

      let bestMatch = null;
      let bestScore = 0;

      Object.entries(referenceImages).forEach(([fileName, refImg]) => {
        const refTensor = imageToTensor(refImg);
        const score = cosineSimilarity(uploadedTensor, refTensor);
        if (score > bestScore) {
          bestScore = score;
          bestMatch = fileName;
        }
      });

      // threshold for match (0.9 = 90% similarity)
      if (bestScore > 0.9 && bestMatch && descriptions[bestMatch]) {
        setResult(descriptions[bestMatch]);
      } else {
        setResult({ class: "Unknown", detail: ["No similar image found."] });
      }

      setLoading(false);
    };
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-12">
      <motion.div
        className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-3xl w-full text-center border border-white/20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Upload Your Cattle Image
        </h1>

        {/* Upload */}
        <div className="mt-6">
          <label className="inline-block px-6 py-3 rounded-lg font-semibold shadow-lg cursor-pointer bg-yellow-400 hover:bg-yellow-500 text-gray-900">
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </label>
        </div>

        {/* Preview */}
        {image && (
          <img
            src={image}
            alt="preview"
            className="mx-auto mt-4 max-h-56 rounded-lg shadow-md"
          />
        )}

        {/* Loader */}
        {loading && <p className="mt-6 text-white">Analyzing image...</p>}

        {/* Result */}
        {result && !loading && (
          <div className="mt-6 text-white text-left bg-white/10 p-4 rounded-md">
            <p className="font-bold text-lg">Class: {result.class}</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              {Array.isArray(result.detail) ? (
                result.detail.map((line, idx) => <li key={idx}>{line}</li>)
              ) : (
                <li>{result.detail}</li>
              )}
            </ul>
          </div>
        )}
      </motion.div>
    </div>
  );
}
