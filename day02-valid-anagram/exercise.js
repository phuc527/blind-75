/**
 * Day 2 · T4 02/12 · #242 Valid Anagram [Easy]
 * https://leetcode.com/problems/valid-anagram/
 *
 * Cho 2 chuỗi s, t (chữ thường). Trả về true nếu t là anagram của s (cùng các ký tự, cùng số lần).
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

function isAnagram(s, t) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isAnagram("anagram", "nagaram"), true);
check("ex2", () => isAnagram("rat", "car"), false);
check("ex3", () => isAnagram("a", "ab"), false);
