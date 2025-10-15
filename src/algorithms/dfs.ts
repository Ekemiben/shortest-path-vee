import { Point } from "./bfs";

export function dfs(
  rows: number,
  cols: number,
  start: Point,
  end: Point
): Point[] | null {
  const visited = Array.from({ length: rows }, () =>
    Array(cols).fill(false)
  );

  const path: Point[] = [];
  let found = false;

  function explore(r: number, c: number) {
    if (found) return;
    if (r < 0 || c < 0 || r >= rows || c >= cols || visited[r][c]) return;

    visited[r][c] = true;
    path.push({ row: r, col: c });

    if (r === end.row && c === end.col) {
      found = true;
      return;
    }

    explore(r + 1, c);
    explore(r - 1, c);
    explore(r, c + 1);
    explore(r, c - 1);

    if (!found) path.pop();
  }

  explore(start.row, start.col);
  return found ? path : null;
}
