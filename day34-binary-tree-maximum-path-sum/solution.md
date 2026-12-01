# Day 34 · Binary Tree Maximum Path Sum

[#124 · Hard](https://leetcode.com/problems/binary-tree-maximum-path-sum/)

## Ý tưởng

gain(node) = tổng lớn nhất của nhánh đi xuống từ node (chỉ chọn 1 phía). Tại mỗi node, cập nhật best = val + gain trái + gain phải (path "gập" tại node). Gain âm thì lấy 0.

## Độ phức tạp

Time O(n) · Space O(h)

## Code

```js
function maxPathSum(root) {
  let best = -Infinity;
  const gain = (node) => {
    if (!node) return 0;
    const l = Math.max(gain(node.left), 0);
    const r = Math.max(gain(node.right), 0);
    best = Math.max(best, node.val + l + r);
    return node.val + Math.max(l, r);
  };
  gain(root);
  return best;
}
```
