/**
 * Day 34 · T4 30/12 · #124 Binary Tree Maximum Path Sum [Hard]
 * https://leetcode.com/problems/binary-tree-maximum-path-sum/
 *
 * Path là dãy node nối nhau (không nhất thiết đi qua root). Trả về tổng lớn nhất của một path.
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

function maxPathSum(root) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxPathSum(toTree([1, 2, 3])), 6);
check("ex2", () => maxPathSum(toTree([-10, 9, 20, null, null, 15, 7])), 42);
check("ex3", () => maxPathSum(toTree([-3])), -3);
