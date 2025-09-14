
import React from "react";
import { motion } from "framer-motion";
import { Stethoscope, Image as ImageIcon } from "lucide-react";

const Home = () => {
  return (
    <div className=" min-h-screen w-full py-16 px-6">
      <div className="container mx-auto max-w-7xl flex flex-col-reverse lg:flex-row items-center gap-14">
        
        {/* Left Section */}
        <div className="flex-1 space-y-8">
          {/* Title & Description */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-5xl font-extrabold text-blue-700 mb-3 leading-tight tracking-tight">
              AI Health Assistant
            </h1>
            <p className="text-gray-600 text-lg max-w-xl">
              Describe your symptoms or upload a skin image to get home remedies, predictions, and nearby care recommendations.
            </p>
          </motion.div>

          {/* Symptom Checker Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Stethoscope className="text-green-500" />
              <h2 className="text-xl font-semibold">Symptom Checker</h2>
            </div>
            <p className="text-gray-500 text-md mb-2">
              Enter your symptoms to receive home remedies and directions to hospitals near you.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              You can describe symptoms like <span className="italic text-gray-600">“headache, fever, cough”</span>. Our assistant provides personalized suggestions and care pathways.
            </p>
          </motion.div>

          {/* Skin Prediction Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <ImageIcon className="text-blue-600" />
              <h2 className="text-xl font-semibold">Skin Disease Prediction</h2>
            </div>
            <p className="text-gray-500 text-md mb-2">
              Upload an image of a skin condition to get AI-powered health predictions.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Our model detects issues like acne, eczema, fungal infections, and more.
              Get quick insights, first-aid tips, and when to consult a doctor.
            </p>
          </motion.div>
        </div>

        {/* Right Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="flex-1 w-full max-w-md"
        >
          <img
            src="home.png"
            alt="Doctor Illustration"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
