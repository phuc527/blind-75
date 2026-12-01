# Day 32 · Kth Smallest Element in a BST

[#230 · Medium](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

## Ý tưởng

Duyệt inorder trên BST cho ra dãy tăng dần. Duyệt inorder bằng stack (không đệ quy) và dừng ngay khi tới phần tử thứ k.

## Độ phức tạp

Time O(h + k) · Space O(h)

## Code

```js
function kthSmallest(root, k) {
  const stack = [];
  let cur = root;
  while (true) {
    while (cur) {
      stack.push(cur);
      cur = cur.left;
    }
    cur = stack.pop();
    if (--k === 0) return cur.val;
    cur = cur.right;
  }
}
```
