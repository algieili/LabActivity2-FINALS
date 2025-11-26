 import React, { useState, useEffect, useRef } from "react";
import * as tf from "@tensorflow/tfjs";

import TrainingStatus from "./components/TrainingStatus";
import ProductsTable from "./components/ProductsTable";
import Controls from "./components/Controls";

function App() {
  const [modelReady, setModelReady] = useState(false);
  const [trainingLog, setTrainingLog] = useState("");
  const [products, setProducts] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const modelRef = useRef(null);

  const trainingFeatures = [
    [20, 50, 3],
    [5, 30, 5],
    [15, 40, 4],
    [8, 60, 2],
  ];

  const trainingLabels = [0, 1, 1, 0];

  const trainModel = async () => {
    setTrainingLog("Building model...");

    const model = tf.sequential();
    model.add(tf.layers.dense({ units: 8, inputShape: [3], activation: "relu" }));
    model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));
    model.compile({ optimizer: "adam", loss: "binaryCrossentropy", metrics: ["accuracy"] });

    const xs = tf.tensor2d(trainingFeatures);
    const ys = tf.tensor2d(trainingLabels, [trainingLabels.length, 1]);

    setTrainingLog("Training...");
    await model.fit(xs, ys, { epochs: 50, shuffle: true });

    modelRef.current = model;
    setModelReady(true);
  };

  const fetchProducts = async () => {
    const simulated = [];

    for (let i = 1; i <= 100; i++) {
      simulated.push({
        id: i,
        name: "Product " + i,
        inventory: Math.floor(Math.random() * 100),
        avgSales: Math.floor(Math.random() * 50),
        leadTime: Math.floor(Math.random() * 10) + 1,
      });
    }

    setProducts(simulated);
  };

  const predictAll = async () => {
    if (!modelRef.current) return;

    const result = [];

    for (const p of products) {
      const t = tf.tensor2d([[p.inventory, p.avgSales, p.leadTime]]);
      const out = modelRef.current.predict(t);
      const prob = (await out.data())[0];

      result.push({
        ...p,
        reorderProbability: prob,
        suggestion: prob > 0.5 ? "Reorder" : "No Reorder",
      });

      t.dispose();
      out.dispose();
    }

    setPredictions(result);
  };

  useEffect(() => {
    (async () => {
      await trainModel();
      await fetchProducts();
      await predictAll();
    })();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Inventory Forecast App</h1>

      <TrainingStatus modelReady={modelReady} trainingLog={trainingLog} />

      <Controls
        onRetrain={async () => {
          await trainModel();
          await predictAll();
        }}
        onRefresh={async () => {
          await fetchProducts();
          await predictAll();
        }}
      />

      <ProductsTable products={predictions} />
    </div>
  );
}

export default App;