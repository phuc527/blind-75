/**
 * Day 59 · T5 21/01 · #62 Unique Paths [Medium]
 * https://leetcode.com/problems/unique-paths/
 *
 * Robot đi từ góc trên trái tới góc dưới phải của lưới m×n, chỉ đi phải hoặc xuống. Có bao nhiêu đường đi?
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

function uniquePaths(m, n) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => uniquePaths(3, 7), 28);
check("ex2", () => uniquePaths(3, 2), 3);
