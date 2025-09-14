import React, { useState } from "react";
import axios from "axios";

function Skin() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setError("⚠️ Please upload an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.post(
        "https://healthassist-yyv9.onrender.com/user/skin/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setResult(res.data);
    } catch (err) {
      console.error("Upload error:", err);
      setError(
        err.response?.data?.error ||
          "❌ Failed to upload image or server is down."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-semibold mb-4">🧴 Skin Disease Detection</h2>

      <form onSubmit={handleSubmit} className="mb-6">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4 w-full border rounded p-2"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
        >
          {loading ? "🔍 Analyzing..." : "Submit"}
        </button>
      </form>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      {/* Flex container for image and result */}
      {(preview || result) && (
        <div className="flex flex-col md:flex-row gap-6 mt-6">
          {/* Uploaded Image */}
          {preview && (
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Uploaded Image</h3>
              <img
                src={preview}
                alt="Uploaded"
                className="rounded-lg w-full max-h-80 object-contain"
              />
            </div>
          )}

          {/* Prediction Result */}
          {result && (
            <div className="flex-1 p-4 border rounded-lg shadow">
              <h3 className="text-xl font-bold mb-2">🧾 Prediction Result</h3>
              <p>
                <strong>Prediction:</strong> {result.class_name}
              </p>
              <p>
                {/* <strong>Confidence:</strong> {result.confidence.toFixed(2)}% */}
              </p>
              {result.description && (
                <div className="mt-4">
                  <p>
                    <strong>Description:</strong> {result.description}
                  </p>
                  <p>
                    <strong>Treatment:</strong> {result.medical_treatment}
                  </p>
                  <p>
                    <strong>Home Remedies:</strong> {result.home_remedies}
                  </p>
                  <p>
                    <strong>Diet:</strong> {result.diet}
                  </p>
                  <br />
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
