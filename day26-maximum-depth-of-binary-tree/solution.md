# Day 26 · Maximum Depth of Binary Tree

[#104 · Easy](https://leetcode.com/problems/maximum-depth-of-binary-tree/)

## Ý tưởng

depth(node) = 1 + max(depth(trái), depth(phải)). Node null có độ sâu 0.

## Độ phức tạp

Time O(n) · Space O(h)

## Code

```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
```
