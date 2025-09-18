import { useState } from "react";
import { motion } from "framer-motion";

function Home() {
  const [image, setImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-6 py-12">
      <motion.div
        className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-10 max-w-3xl w-full text-center border border-white/20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-6">
          Upload Your Cattle Image
        </h1>
        <p className="text-lg text-white/80 mb-8">
          Drag & drop an image of a cow or buffalo below, or click to upload.
        </p>

        {/* Drag & Drop Zone */}
        <motion.div
          className={`border-2 border-dashed rounded-xl p-8 cursor-pointer transition ${
            dragOver
              ? "border-yellow-300 bg-yellow-100/20"
              : "border-white/40 bg-white/10"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          {image ? (
            <motion.img
              src={image}
              alt="Uploaded Preview"
              className="mx-auto max-h-64 rounded-lg shadow-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            />
          ) : (
            <p className="text-white/70 text-lg">
              {dragOver ? "Drop your image here..." : "Drag & drop image here"}
            </p>
          )}
        </motion.div>

        {/* Upload Button */}
        <div className="mt-6">
          <label className="inline-block bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-lg cursor-pointer transition">
            Upload Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>
      </motion.div>
    </div>
  );
}

export default Home;
