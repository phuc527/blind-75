/**
 * Day 75 · T5 04/02 · #371 Sum of Two Integers [Medium]
 * https://leetcode.com/problems/sum-of-two-integers/
 *
 * Tính a + b mà không dùng toán tử + hoặc -.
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

function getSum(a, b) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => getSum(1, 2), 3);
check("ex2", () => getSum(2, 3), 5);
check("ex3", () => getSum(-1, 1), 0);
