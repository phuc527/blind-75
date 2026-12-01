/**
 * Day 53 · T7 16/01 · #91 Decode Ways [Medium]
 * https://leetcode.com/problems/decode-ways/
 *
 * 'A'=1 … 'Z'=26. Chuỗi số s có bao nhiêu cách giải mã?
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

function numDecodings(s) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => numDecodings("12"), 2);
check("ex2", () => numDecodings("226"), 3);
check("ex3", () => numDecodings("06"), 0);
check("ex4", () => numDecodings("10"), 1);
