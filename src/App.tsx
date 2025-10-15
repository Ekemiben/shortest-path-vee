import React, { useState } from "react";
import Grid from "./components/Grid";

function App() {
  const [rows, setRows] = useState(10);
  const [cols, setCols] = useState(10);
  const [showGrid, setShowGrid] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-gray-50">
      <h1 className="text-2xl font-bold text-blue-700">Shortest Path Visualizer</h1>

      {!showGrid ? (
        <div className="flex space-x-2">
          <input
            type="number"
            min={2}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            className="border p-2 rounded"
            placeholder="Rows"
          />
          <input
            type="number"
            min={2}
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            className="border p-2 rounded"
            placeholder="Columns"
          />
          <button
            onClick={() => setShowGrid(true)}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Create Grid
          </button>
        </div>
      ) : (
        <Grid rows={rows} cols={cols} />
      )}
    </div>
  );
}

export default App;
