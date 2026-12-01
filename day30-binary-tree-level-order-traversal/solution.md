# Day 30 · Binary Tree Level Order Traversal

[#102 · Medium](https://leetcode.com/problems/binary-tree-level-order-traversal/)

## Ý tưởng

BFS theo từng tầng: queue chứa các node của tầng hiện tại, từ đó tạo queue cho tầng kế tiếp.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function levelOrder(root) {
  if (!root) return [];
  const res = [];
  let level = [root];
  while (level.length) {
    res.push(level.map((n) => n.val));
    const next = [];
    for (const n of level) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    level = next;
  }
  return res;
}
```
