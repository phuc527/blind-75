/**
 * Day 32 · T2 28/12 · #230 Kth Smallest Element in a BST [Medium]
 * https://leetcode.com/problems/kth-smallest-element-in-a-bst/
 *
 * Trả về giá trị nhỏ thứ k (đánh số từ 1) trong BST.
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

function kthSmallest(root, k) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => kthSmallest(toTree([3, 1, 4, null, 2]), 1), 1);
check("ex2", () => kthSmallest(toTree([5, 3, 6, 2, 4, null, null, 1]), 3), 3);
