# Day 46 · Graph Valid Tree

[#261 · Medium](https://leetcode.com/problems/graph-valid-tree/)

## Ý tưởng

Cây = đúng n-1 cạnh + không có chu trình (2 điều này kéo theo liên thông). Dùng Union-Find: cạnh nào nối 2 node đã chung gốc thì có chu trình.

## Độ phức tạp

Time O(E · α(n)) · Space O(n)

## Code

```js
function validTree(n, edges) {
  if (edges.length !== n - 1) return false;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return false;
    parent[ra] = rb;
  }
  return true;
}
```
