import React from "react";
import { Point } from "../algorithms/bfs";

interface CellProps {
  point: Point;
  isStart: boolean;
  isEnd: boolean;
  isPath: boolean;
  onClick: (point: Point) => void;
}

export default function Cell({ point, isStart, isEnd, isPath, onClick }: CellProps) {
  const base = "w-8 h-8 border cursor-pointer";
  const bg = isStart
    ? "bg-green-500"
    : isEnd
    ? "bg-red-500"
    : isPath
    ? "bg-blue-400"
    : "bg-gray-200 hover:bg-gray-300";
  return (
    <div
      className={`${base} ${bg}`}
      onClick={() => onClick(point)}
    />
  );
}
