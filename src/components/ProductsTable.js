import React from "react";

export default function ProductsTable({ products }) {
  return (
    <div>
      <h3>Inventory Predictions</h3>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Inventory</th>
            <th>Avg Sales</th>
            <th>Lead Time</th>
            <th>Reorder Probability</th>
            <th>Suggestion</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.inventory}</td>
              <td>{p.avgSales}</td>
              <td>{p.leadTime}</td>
              <td>{p.reorderProbability.toFixed(3)}</td>
              <td
                style={{
                  color: p.suggestion === "Reorder" ? "red" : "green",
                  fontWeight: "bold",
                }}
              >
                {p.suggestion}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
