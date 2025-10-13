import React from "react";
import { motion } from "framer-motion";
import { Users, Info, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen w-full py-16 px-6 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="container mx-auto max-w-7xl flex flex-col items-center gap-16">
        
        {/* Top Section: Content */}
        <div className="flex-1 space-y-12 w-full max-w-6xl">
          {/* Title & Description */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <h1 className="text-5xl font-extrabold text-blue-700 mb-4 leading-tight tracking-tight">
              About AI Health Assistant
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              AI Health Assistant is designed to make healthcare easier and smarter. Whether you want to check your symptoms or predict skin conditions, our AI-powered tools provide fast, reliable insights with personalized recommendations.
            </p>
          </motion.div>

          {/* Features / Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Users className="text-green-500" />
                <h2 className="text-xl font-semibold">Personalized Guidance</h2>
              </div>
              <p className="text-gray-500 text-md mb-2">
                Get advice tailored to your symptoms and health needs.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our AI interprets your inputs to provide actionable health suggestions, helping you make informed decisions quickly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Heart className="text-red-500" />
                <h2 className="text-xl font-semibold">Skin Disease Prediction</h2>
              </div>
              <p className="text-gray-500 text-md mb-2">
                Upload skin images to detect conditions instantly.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Detect acne, eczema, fungal infections, and other conditions. Receive recommendations for treatment, home remedies, and specialist consultation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition duration-300 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Info className="text-blue-600" />
                <h2 className="text-xl font-semibold">Reliable Health Insights</h2>
              </div>
              <p className="text-gray-500 text-md mb-2">
                Accurate AI-based information for quick decision-making.
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI Health Assistant leverages advanced AI models to provide accurate predictions, empowering you with reliable health information anytime, anywhere.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section: Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col md:flex-row justify-center items-center gap-10 w-full"
        >
          <img
            src="bot1.png" // Replace with your first image
            alt="About Illustration"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 max-w-xs w-full"
          />
          <img
            src="skin.png" // Replace with your second image
            alt="About Illustration"
            className="rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-500 max-w-xs w-full"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default About;
