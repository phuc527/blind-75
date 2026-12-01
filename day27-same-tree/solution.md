# Day 27 · Same Tree

[#100 · Easy](https://leetcode.com/problems/same-tree/)

## Ý tưởng

Đệ quy: cả 2 null thì true. 1 bên null hoặc khác val thì false. Còn lại thì so sánh tiếp 2 cây con trái và 2 cây con phải.

## Độ phức tạp

Time O(n) · Space O(h)

## Code

```js
function isSameTree(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}
```
