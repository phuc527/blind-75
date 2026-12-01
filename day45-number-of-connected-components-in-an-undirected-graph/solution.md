# Day 45 · Number of Connected Components in an Undirected Graph

[#323 · Medium](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/)

## Ý tưởng

Union-Find: ban đầu có n thành phần. Mỗi cạnh nối 2 gốc khác nhau thì union lại và giảm count đi 1. Dùng path compression để find gần O(1).

## Độ phức tạp

Time O(E · α(n)) · Space O(n)

## Code

```js
function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let count = n;
  for (const [a, b] of edges) {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) {
      parent[ra] = rb;
      count--;
    }
  }
  return count;
}
```
