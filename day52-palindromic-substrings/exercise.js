/**
 * Day 52 · T6 15/01 · #647 Palindromic Substrings [Medium]
 * https://leetcode.com/problems/palindromic-substrings/
 *
 * Đếm số chuỗi con đối xứng trong s.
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

function countSubstrings(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => countSubstrings("abc"), 3);
check("ex2", () => countSubstrings("aaa"), 6);
