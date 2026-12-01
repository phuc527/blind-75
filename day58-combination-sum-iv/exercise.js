/**
 * Day 58 · T4 20/01 · #377 Combination Sum IV [Medium]
 * https://leetcode.com/problems/combination-sum-iv/
 *
 * Đếm số dãy (có tính thứ tự) gồm các phần tử của nums có tổng = target.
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

function combinationSum4(nums, target) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => combinationSum4([1, 2, 3], 4), 7);
check("ex2", () => combinationSum4([9], 3), 0);
