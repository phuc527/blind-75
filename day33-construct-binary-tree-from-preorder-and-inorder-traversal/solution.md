# Day 33 · Construct Binary Tree from Preorder and Inorder

[#105 · Medium](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

## Ý tưởng

Phần tử đầu của preorder là root. Vị trí của root trong inorder chia ra cây trái và cây phải. Dùng Map value → index để tra cứu O(1), và một con trỏ p chạy trên preorder.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function buildTree(preorder, inorder) {
  const idx = new Map(inorder.map((v, i) => [v, i]));
  let p = 0;
  const build = (lo, hi) => {
    if (lo > hi) return null;
    const val = preorder[p++];
    const node = new TreeNode(val);
    const m = idx.get(val);
    node.left = build(lo, m - 1);
    node.right = build(m + 1, hi);
    return node;
  };
  return build(0, inorder.length - 1);
}
```
