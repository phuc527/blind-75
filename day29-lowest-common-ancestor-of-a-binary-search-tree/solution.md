# Day 29 · Lowest Common Ancestor of a BST

[#235 · Medium](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)

## Ý tưởng

Tận dụng tính chất BST: p, q đều nhỏ hơn node thì đi trái, đều lớn hơn thì đi phải. Còn lại (2 node tách ra 2 phía hoặc trùng node) thì node hiện tại là LCA.

## Độ phức tạp

Time O(h) · Space O(1)

## Code

```js
function lowestCommonAncestor(root, p, q) {
  let node = root;
  while (node) {
    if (p.val < node.val && q.val < node.val) node = node.left;
    else if (p.val > node.val && q.val > node.val) node = node.right;
    else return node;
  }
}
```
