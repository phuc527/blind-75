/**
 * Day 13 · T7 12/12 · #3 Longest Substring Without Repeating Characters [Medium]
 * https://leetcode.com/problems/longest-substring-without-repeating-characters/
 *
 * Trả về độ dài chuỗi con liên tiếp dài nhất không có ký tự lặp lại.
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

function lengthOfLongestSubstring(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => lengthOfLongestSubstring("abcabcbb"), 3);
check("ex2", () => lengthOfLongestSubstring("bbbbb"), 1);
check("ex3", () => lengthOfLongestSubstring("pwwkew"), 3);
check("ex4", () => lengthOfLongestSubstring(""), 0);
