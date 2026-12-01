/**
 * Day 16 · T2 14/12 · #20 Valid Parentheses [Easy]
 * https://leetcode.com/problems/valid-parentheses/
 *
 * Chuỗi gồm ()[]{}. Kiểm tra dấu ngoặc có đóng mở đúng thứ tự và đúng loại không.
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

function isValid(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isValid("()[]{}"), true);
check("ex2", () => isValid("(]"), false);
check("ex3", () => isValid("([)]"), false);
check("ex4", () => isValid("{[]}"), true);
check("ex5", () => isValid("("), false);
