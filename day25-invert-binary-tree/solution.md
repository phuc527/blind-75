# Day 25 · Invert Binary Tree

[#226 · Easy](https://leetcode.com/problems/invert-binary-tree/)

## Ý tưởng

Đệ quy: lật cây con trái và cây con phải, rồi đổi chỗ chúng cho nhau.

## Độ phức tạp

Time O(n) · Space O(h)

## Code

```js
function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}
```
