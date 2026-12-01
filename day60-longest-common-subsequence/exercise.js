/**
 * Day 60 · T6 22/01 · #1143 Longest Common Subsequence [Medium]
 * https://leetcode.com/problems/longest-common-subsequence/
 *
 * Trả về độ dài dãy con chung dài nhất của 2 chuỗi.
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

function longestCommonSubsequence(text1, text2) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => longestCommonSubsequence("abcde", "ace"), 3);
check("ex2", () => longestCommonSubsequence("abc", "abc"), 3);
check("ex3", () => longestCommonSubsequence("abc", "def"), 0);
