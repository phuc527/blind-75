/**
 * Day 71 · CN 31/01 · #191 Number of 1 Bits [Easy]
 * https://leetcode.com/problems/number-of-1-bits/
 *
 * Đếm số bit 1 trong biểu diễn nhị phân của n.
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

function hammingWeight(n) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => hammingWeight(11), 3);
check("ex2", () => hammingWeight(128), 1);
check("ex3", () => hammingWeight(2147483645), 30);
