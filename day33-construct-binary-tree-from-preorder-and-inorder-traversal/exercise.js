/**
 * Day 33 · T3 29/12 · #105 Construct Binary Tree from Preorder and Inorder [Medium]
 * https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
 *
 * Dựng lại cây từ kết quả duyệt preorder và inorder (các giá trị không trùng nhau).
 *
 * Chạy: node exercise.js
 * Bí quá? Xem solution.md
 */
const {
  check,
  ListNode,
  TreeNode,
  GraphNode,
  toList,
  fromList,
  toTree,
  fromTree,
  findNode,
  toGraph,
  fromGraph,
  sortGroups,
  sortRows,
} = require("../_helpers");

function buildTree(preorder, inorder) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => fromTree(buildTree([3, 9, 20, 15, 7], [9, 3, 15, 20, 7])), [
  3,
  9,
  20,
  null,
  null,
  15,
  7,
]);
check("ex2", () => fromTree(buildTree([-1], [-1])), [-1]);
