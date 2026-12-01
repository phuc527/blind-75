/**
 * Day 31 · CN 27/12 · #98 Validate Binary Search Tree [Medium]
 * https://leetcode.com/problems/validate-binary-search-tree/
 *
 * Kiểm tra cây có phải BST hợp lệ không: mọi node bên trái < node < mọi node bên phải.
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

function isValidBST(root) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isValidBST(toTree([2, 1, 3])), true);
check("ex2", () => isValidBST(toTree([5, 1, 4, null, null, 3, 6])), false);
check("ex3", () => isValidBST(toTree([5, 4, 6, null, null, 3, 7])), false);
