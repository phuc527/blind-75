/**
 * Day 57 · T3 19/01 · #300 Longest Increasing Subsequence [Medium]
 * https://leetcode.com/problems/longest-increasing-subsequence/
 *
 * Trả về độ dài dãy con tăng nghiêm ngặt dài nhất (không cần liên tiếp).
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

function lengthOfLIS(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), 4);
check("ex2", () => lengthOfLIS([0, 1, 0, 3, 2, 3]), 4);
check("ex3", () => lengthOfLIS([7, 7, 7, 7]), 1);
