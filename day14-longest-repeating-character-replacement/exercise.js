/**
 * Day 14 · CN 13/12 · #424 Longest Repeating Character Replacement [Medium]
 * https://leetcode.com/problems/longest-repeating-character-replacement/
 *
 * s gồm chữ hoa. Được đổi tối đa k ký tự. Trả về độ dài chuỗi con dài nhất toàn 1 loại ký tự.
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

function characterReplacement(s, k) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => characterReplacement("ABAB", 2), 4);
check("ex2", () => characterReplacement("AABABBA", 1), 4);
