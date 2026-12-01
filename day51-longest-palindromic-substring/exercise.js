/**
 * Day 51 · T5 14/01 · #5 Longest Palindromic Substring [Medium]
 * https://leetcode.com/problems/longest-palindromic-substring/
 *
 * Trả về chuỗi con đối xứng (palindrome) dài nhất của s.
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

function longestPalindrome(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => ["bab", "aba"].includes(longestPalindrome("babad")), true);
check("ex2", () => longestPalindrome("cbbd"), "bb");
check("ex3", () => longestPalindrome("a"), "a");
