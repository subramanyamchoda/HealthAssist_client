import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Bot = () => {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!message.trim() && !image) return;

    const user = JSON.parse(localStorage.getItem("user"))?.user;
    if (!user?.id) {
      setChat((prev) => [
        ...prev,
        { role: "system", content: "🚫 User not found. Please login or register." },
      ]);
      return;
    }

    // --- Show user message in chat immediately ---
    if (message) {
      setChat((prev) => [...prev, { role: "user", content: message }]);
    }
    if (image) {
      setChat((prev) => [
        ...prev,
        {
          role: "user",
          content: (
            <img
              src={URL.createObjectURL(image)}
              alt="uploaded"
              className="max-w-xs rounded-lg shadow-md"
            />
          ),
        },
      ]);
    }

    setMessage("");
    setImage(null);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("user_id", user.id);
      if (message) formData.append("message", message);
      if (image) formData.append("image", image);

      const response = await axios.post("https://healthassist-yyv9.onrender.com/user/bot/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const botMessage =
        response.data.record?.bot_response || "⚠️ No reply received from AI.";
      const hospitals = response.data.suggested_hospitals || [];

      const hospitalList = hospitals.length
        ? hospitals.map((h, i) =>
            h.error ? (
              <div key={i}>❗ {h.error}</div>
            ) : (
              <div key={i} className="mt-2">
                🏥 <strong>{h.name}</strong>
                <br />📍 {h.address}
                <br />
                <a
                  href={h.map_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  🔗 View on Map
                </a>
              </div>
            )
          )
        : "No hospitals found near your location.";

      setChat((prev) => [
        ...prev,
        { role: "bot", content: botMessage },
        { role: "bot", content: hospitalList },
      ]);
    } catch (error) {
      setChat((prev) => [
        ...prev,
        { role: "system", content: "⚠️ API error: " + error.message },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 bg-white rounded-2xl shadow-xl border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        🩺 AI Health Assistant
      </h2>

      {/* Chat Box */}
      <div className="h-[500px] overflow-y-auto bg-gray-50 p-4 rounded-xl border">
        {chat.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`mb-3 px-4 py-3 max-w-[80%] rounded-xl whitespace-pre-wrap shadow-sm ${
              msg.role === "user"
                ? "ml-auto bg-blue-600 text-white text-right"
                : msg.role === "system"
                ? "bg-yellow-100 text-yellow-800 text-sm text-center mx-auto"
                : "bg-gray-200 text-gray-900"
            }`}
          >
            {msg.content}
          </motion.div>
        ))}
        {loading && (
          <motion.div
            className="text-sm italic text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            🤖 Typing...
          </motion.div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Section */}
      <div className="mt-5 flex gap-3 items-center">
        <input
          type="text"
          placeholder="Describe your symptoms..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Bot;
