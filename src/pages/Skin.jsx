import React, { useState } from "react";
import axios from "axios";
import {
  FiUpload,
  FiActivity,
  FiInfo,
  FiHeart,
  FiHome,
  FiUserCheck,
} from "react-icons/fi";

function Skin() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const user_id = user?.user?.id || user?.id;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user_id) {
      setError("⚠️ Please log in before uploading an image.");
      return;
    }
    if (!image) {
      setError("⚠️ Please upload an image");
      return;
    }

    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("image", image);

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post("https://healthassist-yyv9.onrender.com/user/skin/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      console.error("Upload error:", err);
      setError(
        err.response?.data?.error ||
          "❌ Server error — please make sure you are logged in."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-100 flex flex-col items-center py-4 px-4">
      <h2 className="text-4xl font-bold text-blue-800 mb-8 text-center drop-shadow-lg">
        🧴 Skin Disease Detection
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 flex flex-col md:flex-row items-center gap-4 w-full max-w-3xl"
      >
        <label className="flex items-center gap-3 cursor-pointer bg-white p-4 rounded-xl shadow-lg hover:bg-blue-50 transition">
          <FiUpload size={28} className="text-blue-600" />
          <span className="font-medium">{image ? image.name : "Choose an image..."}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:bg-gray-300 transition"
        >
          {loading ? "🔍 Analyzing..." : "Submit"}
        </button>
      </form>

      {error && <p className="text-red-500 mb-4 font-medium">{error}</p>}

      {(preview || result) && (
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
          {preview && (
            <div className="flex-1 bg-white p-6 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-blue-700">
                <FiActivity /> Uploaded Image
              </h3>
              <img
                src={preview}
                alt="Uploaded"
                className="rounded-xl w-full max-h-96 object-contain border-2 border-blue-200"
              />
            </div>
          )}

          {result && (
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-2xl space-y-4">
              <h3 className="text-3xl font-bold text-blue-700 flex items-center gap-3 mb-4">
                <FiInfo /> Prediction Result
              </h3>

              <div className="space-y-2">
                <p className="text-lg">
                  <strong>Prediction:</strong>{" "}
                  <span className="text-green-600 text-xl">{result.class_name}</span>
                </p>
                <p className="text-lg">
                  <strong>Confidence:</strong>{" "}
                  <span className="text-purple-600 text-xl">{result.confidence?.toFixed(2)}%</span>
                </p>
              </div>

              {result.description && (
                <div className="space-y-3 text-gray-700">
                  <p><strong>Description:</strong> {result.description}</p>
                  <p><FiHeart className="inline mr-2 text-red-500" /><strong>Medical Treatment:</strong> {result.medical_treatment}</p>
                  <p><FiHome className="inline mr-2 text-yellow-500" /><strong>Home Remedies:</strong> {result.home_remedies}</p>
                  <p><strong>Diet Suggestions:</strong> {result.diet}</p>
                  <p><FiUserCheck className="inline mr-2 text-green-500" /><strong>Specialist Doctors:</strong> {Array.isArray(result.specialist_doctors) ? result.specialist_doctors.join(", ") : result.specialist_doctors}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Skin;
