export interface Point {
  row: number;
  col: number;
}

export function bfs(
  rows: number,
  cols: number,
  start: Point,
  end: Point
): Point[] | null {
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const queue: [Point, Point[]][] = [[start, [start]]];
  const visited = Array.from({ length: rows }, () =>
    Array(cols).fill(false)
  );

  visited[start.row][start.col] = true;

  while (queue.length > 0) {
    const [current, path] = queue.shift()!;
    if (current.row === end.row && current.col === end.col) return path;

    for (const [dr, dc] of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      if (
        nr >= 0 &&
        nc >= 0 &&
        nr < rows &&
        nc < cols &&
        !visited[nr][nc]
      ) {
        visited[nr][nc] = true;
        queue.push([{ row: nr, col: nc }, [...path, { row: nr, col: nc }]]);
      }
    }
  }
  return null;
}
