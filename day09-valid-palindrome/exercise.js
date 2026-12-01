/**
 * Day 9 · T3 08/12 · #125 Valid Palindrome [Easy]
 * https://leetcode.com/problems/valid-palindrome/
 *
 * Bỏ ký tự không phải chữ/số, không phân biệt hoa thường. Chuỗi có đọc xuôi ngược như nhau không?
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

function isPalindrome(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isPalindrome("A man, a plan, a canal: Panama"), true);
check("ex2", () => isPalindrome("race a car"), false);
check("ex3", () => isPalindrome(" "), true);
