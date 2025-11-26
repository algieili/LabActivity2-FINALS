import React from "react";

export default function TrainingStatus({ modelReady, trainingLog }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Model Status</h3>
      <p><strong>Status:</strong> {modelReady ? "Model Ready ✔" : "Training..."}</p>
      <p><strong>Log:</strong> {trainingLog}</p>
    </div>
  );
}
