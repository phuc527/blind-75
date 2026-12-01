# Day 43 · Pacific Atlantic Water Flow

[#417 · Medium](https://leetcode.com/problems/pacific-atlantic-water-flow/)

## Ý tưởng

Đi ngược chiều: DFS từ bờ của từng đại dương leo lên các ô cao hơn hoặc bằng. Ô nào được cả 2 lượt DFS chạm tới là đáp án.

## Độ phức tạp

Time O(m · n) · Space O(m · n)

## Code

```js
function pacificAtlantic(heights) {
  const m = heights.length;
  const n = heights[0].length;
  const grid = () => Array.from({ length: m }, () => new Array(n).fill(false));
  const pac = grid();
  const atl = grid();
  const dfs = (i, j, seen, prev) => {
    if (
      i < 0 ||
      j < 0 ||
      i >= m ||
      j >= n ||
      seen[i][j] ||
      heights[i][j] < prev
    )
      return;
    seen[i][j] = true;
    const h = heights[i][j];
    dfs(i + 1, j, seen, h);
    dfs(i - 1, j, seen, h);
    dfs(i, j + 1, seen, h);
    dfs(i, j - 1, seen, h);
  };
  for (let i = 0; i < m; i++) {
    dfs(i, 0, pac, -Infinity);
    dfs(i, n - 1, atl, -Infinity);
  }
  for (let j = 0; j < n; j++) {
    dfs(0, j, pac, -Infinity);
    dfs(m - 1, j, atl, -Infinity);
  }
  const res = [];
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) if (pac[i][j] && atl[i][j]) res.push([i, j]);
  return res;
}
```
