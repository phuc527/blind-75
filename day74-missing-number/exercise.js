/**
 * Day 74 · T4 03/02 · #268 Missing Number [Easy]
 * https://leetcode.com/problems/missing-number/
 *
 * nums chứa n số khác nhau trong khoảng [0, n]. Tìm số bị thiếu.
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

function missingNumber(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => missingNumber([3, 0, 1]), 2);
check("ex2", () => missingNumber([0, 1]), 2);
check("ex3", () => missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
