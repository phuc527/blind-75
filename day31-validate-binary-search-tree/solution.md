# Day 31 · Validate Binary Search Tree

[#98 · Medium](https://leetcode.com/problems/validate-binary-search-tree/)

## Ý tưởng

Mỗi node phải nằm trong khoảng (lo, hi) do tổ tiên quy định. Đi trái thì hi = val, đi phải thì lo = val. Bẫy thường gặp: chỉ so sánh với con trực tiếp là chưa đủ.

## Độ phức tạp

Time O(n) · Space O(h)

## Code

```js
function isValidBST(root, lo = -Infinity, hi = Infinity) {
  if (!root) return true;
  if (root.val <= lo || root.val >= hi) return false;
  return (
    isValidBST(root.left, lo, root.val) && isValidBST(root.right, root.val, hi)
  );
}
```
