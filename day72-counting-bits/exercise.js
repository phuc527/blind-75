/**
 * Day 72 · T2 01/02 · #338 Counting Bits [Easy]
 * https://leetcode.com/problems/counting-bits/
 *
 * Trả về mảng ans độ dài n+1 với ans[i] = số bit 1 của i. Mục tiêu O(n).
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

function countBits(n) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => countBits(2), [0, 1, 1]);
check("ex2", () => countBits(5), [0, 1, 1, 2, 1, 2]);
