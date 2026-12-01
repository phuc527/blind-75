# Day 42 · Clone Graph

[#133 · Medium](https://leetcode.com/problems/clone-graph/)

## Ý tưởng

DFS kèm Map node gốc → node copy. Map vừa tránh vòng lặp vô hạn trên chu trình, vừa giúp các cạnh trỏ đúng tới bản copy.

## Độ phức tạp

Time O(V + E) · Space O(V)

## Code

```js
function cloneGraph(node) {
  const map = new Map();
  const dfs = (n) => {
    if (!n) return null;
    if (map.has(n)) return map.get(n);
    const copy = new GraphNode(n.val);
    map.set(n, copy);
    copy.neighbors = n.neighbors.map(dfs);
    return copy;
  };
  return dfs(node);
}
```
