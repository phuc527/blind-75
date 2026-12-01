# Day 41 · Number of Islands

[#200 · Medium](https://leetcode.com/problems/number-of-islands/)

## Ý tưởng

Duyệt lưới, gặp "1" thì đếm +1 rồi DFS "nhấn chìm" cả hòn đảo (đổi thành "0") để không đếm lại.

## Độ phức tạp

Time O(m · n) · Space O(m · n) (stack đệ quy)

## Code

```js
function numIslands(grid) {
  const m = grid.length;
  const n = grid[0].length;
  let count = 0;
  const sink = (i, j) => {
    if (i < 0 || j < 0 || i >= m || j >= n || grid[i][j] !== "1") return;
    grid[i][j] = "0";
    sink(i + 1, j);
    sink(i - 1, j);
    sink(i, j + 1);
    sink(i, j - 1);
  };
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] === "1") {
        count++;
        sink(i, j);
      }
    }
  }
  return count;
}
```
