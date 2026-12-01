/**
 * Day 15 · CN 13/12 · #76 Minimum Window Substring [Hard]
 * https://leetcode.com/problems/minimum-window-substring/
 *
 * Tìm chuỗi con ngắn nhất của s chứa đủ mọi ký tự của t (tính cả số lần lặp). Không có thì trả về "".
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

function minWindow(s, t) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => minWindow("ADOBECODEBANC", "ABC"), "BANC");
check("ex2", () => minWindow("a", "a"), "a");
check("ex3", () => minWindow("a", "aa"), "");
