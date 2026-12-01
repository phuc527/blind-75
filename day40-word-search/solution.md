# Day 40 · Word Search

[#79 · Medium](https://leetcode.com/problems/word-search/)

## Ý tưởng

Backtracking: DFS từ mỗi ô. Tạm đánh dấu ô đang đi là '#', thử 4 hướng, rồi khôi phục lại ô khi quay lui.

## Độ phức tạp

Time O(m · n · 4^L) · Space O(L)

## Code

```js
function exist(board, word) {
  const m = board.length;
  const n = board[0].length;
  const dfs = (i, j, k) => {
    if (k === word.length) return true;
    if (i < 0 || j < 0 || i >= m || j >= n || board[i][j] !== word[k])
      return false;
    const c = board[i][j];
    board[i][j] = "#";
    const ok =
      dfs(i + 1, j, k + 1) ||
      dfs(i - 1, j, k + 1) ||
      dfs(i, j + 1, k + 1) ||
      dfs(i, j - 1, k + 1);
    board[i][j] = c;
    return ok;
  };
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) if (dfs(i, j, 0)) return true;
  return false;
}
```
