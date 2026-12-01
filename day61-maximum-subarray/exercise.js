/**
 * Day 61 · T7 23/01 · #53 Maximum Subarray [Medium]
 * https://leetcode.com/problems/maximum-subarray/
 *
 * Trả về tổng lớn nhất của một mảng con liên tiếp.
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

function maxSubArray(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
check("ex2", () => maxSubArray([1]), 1);
check("ex3", () => maxSubArray([5, 4, -1, 7, 8]), 23);
