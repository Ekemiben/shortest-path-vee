import React, { useState } from "react";
import Cell from "./Cell";
import { bfs, Point } from "../algorithms/bfs";
import { dfs } from "../algorithms/dfs";


interface GridProps {
  rows: number;
  cols: number;
}

export default function Grid({ rows, cols }: GridProps) {
  const [start, setStart] = useState<Point | null>(null);
  const [end, setEnd] = useState<Point | null>(null);
  const [path, setPath] = useState<Point[]>([]);
  const [algorithm, setAlgorithm] = useState<"BFS" | "DFS">("BFS");

  const handleClick = (point: Point) => {
    if (!start) setStart(point);
    else if (!end) setEnd(point);
  };

  const handleFindPath = () => {
    if (!start || !end) return alert("Select start and end points!");
    const result =
      algorithm === "BFS"
        ? bfs(rows, cols, start, end)
        : dfs(rows, cols, start, end);
    if (!result) alert("No path found!");
    setPath(result || []);
  };

  const handleReset = () => {
    setStart(null);
    setEnd(null);
    setPath([]);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="flex space-x-4">
        <button
          onClick={handleFindPath}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Find Path ({algorithm})
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
        <select
          value={algorithm}
          onChange={(e) => setAlgorithm(e.target.value as "BFS" | "DFS")}
          className="border p-2 rounded"
        >
          <option value="BFS">BFS</option>
          <option value="DFS">DFS</option>
        </select>
      </div>

      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 2rem)` }}>
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const point = { row: r, col: c };
            const isStart = start?.row === r && start?.col === c;
            const isEnd = end?.row === r && end?.col === c;
            const isPath = path.some(p => p.row === r && p.col === c);
            return (
              <Cell
                key={`${r}-${c}`}
                point={point}
                isStart={isStart}
                isEnd={isEnd}
                isPath={isPath}
                onClick={handleClick}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
