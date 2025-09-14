import React from "react";

function PredictionCard({ data }) {
  const { prediction, confidence, details, message, image_url, disclaimer } = data;

  return (
    <div className="mt-6 p-4 border rounded bg-gray-50">
      <h3 className="text-xl font-bold mb-2">Prediction Result</h3>

      <p className="mb-2">
        <strong>Disease:</strong> {prediction}
      </p>
      <p className="mb-2">
        <strong>Confidence:</strong> {(confidence * 100).toFixed(2)}%
      </p>

      {details && (
        <div className="text-sm text-gray-700 space-y-2">
          <p><strong>Description:</strong> {details.description}</p>
          <p><strong>Medical Treatment:</strong> {details.medical_treatment}</p>
          <p><strong>Home Remedies:</strong> {details.home_remedies}</p>
          <p><strong>Diet:</strong> {details.diet}</p>
        </div>
      )}

      {message && (
        <p className="mt-3 italic text-gray-600">📝 User Note: {message}</p>
      )}

      {disclaimer && (
        <p className="mt-4 text-xs text-red-600">{disclaimer}</p>
      )}

      {image_url && (
        <img
          src={`http://127.0.0.1:8000${image_url}`}
          alt="Uploaded"
          className="mt-4 w-full rounded-md"
        />
      )}
    </div>
  );
}

export default PredictionCard;
