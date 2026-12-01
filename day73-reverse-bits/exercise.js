/**
 * Day 73 · T3 02/02 · #190 Reverse Bits [Easy]
 * https://leetcode.com/problems/reverse-bits/
 *
 * Đảo ngược thứ tự 32 bit của n (số không dấu), trả về số mới.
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

function reverseBits(n) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => reverseBits(43261596), 964176192);
check("ex2", () => reverseBits(4294967293), 3221225471);
