import React from "react";

export default function Controls({ onRetrain, onRefresh }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={onRetrain} style={{ marginRight: 10 }}>
        Retrain Model
      </button>

      <button onClick={onRefresh}>
        Refresh Products
      </button>
    </div>
  );
}
