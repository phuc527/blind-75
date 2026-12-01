/**
 * Day 8 · T2 07/12 · #128 Longest Consecutive Sequence [Medium]
 * https://leetcode.com/problems/longest-consecutive-sequence/
 *
 * Cho nums chưa sort. Trả về độ dài dãy số nguyên liên tiếp dài nhất. Yêu cầu O(n).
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

function longestConsecutive(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => longestConsecutive([100, 4, 200, 1, 3, 2]), 4);
check("ex2", () => longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]), 9);
check("ex3", () => longestConsecutive([]), 0);
