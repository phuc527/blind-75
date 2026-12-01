# Day 28 · Subtree of Another Tree

[#572 · Easy](https://leetcode.com/problems/subtree-of-another-tree/)

## Ý tưởng

Tại mỗi node của root, kiểm tra isSameTree với subRoot (dùng lại bài hôm qua). Muốn O(m+n) thì serialize 2 cây rồi tìm chuỗi con bằng KMP.

## Độ phức tạp

Time O(m · n) · Space O(h)

## Code

```js
function isSubtree(root, subRoot) {
  if (!root) return false;
  return (
    same(root, subRoot) ||
    isSubtree(root.left, subRoot) ||
    isSubtree(root.right, subRoot)
  );
}

function same(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return same(p.left, q.left) && same(p.right, q.right);
}
```
