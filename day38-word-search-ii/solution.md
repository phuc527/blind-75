# Day 38 · Word Search II

[#212 · Hard](https://leetcode.com/problems/word-search-ii/)

## Ý tưởng

Dựng Trie từ words, rồi DFS từ mỗi ô và đi theo Trie cùng lúc, nên tìm được mọi từ trong 1 lượt duyệt bảng. Lưu từ ở node cuối, tìm thấy thì gán null để không bị trùng. Đánh dấu ô đã đi bằng '#'.

## Độ phức tạp

Time O(m · n · 4 · 3^(L-1)) · Space O(tổng số ký tự của words)

## Code

```js
function findWords(board, words) {
  const root = {};
  for (const w of words) {
    let node = root;
    for (const c of w) node = node[c] || (node[c] = {});
    node.word = w;
  }
  const m = board.length;
  const n = board[0].length;
  const res = [];
  const dfs = (i, j, parent) => {
    const c = board[i][j];
    const node = parent[c];
    if (!node) return;
    if (node.word) {
      res.push(node.word);
      node.word = null;
    }
    board[i][j] = "#";
    if (i > 0) dfs(i - 1, j, node);
    if (j > 0) dfs(i, j - 1, node);
    if (i < m - 1) dfs(i + 1, j, node);
    if (j < n - 1) dfs(i, j + 1, node);
    board[i][j] = c;
  };
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) dfs(i, j, root);
  return res;
}
```
