/**
 * Day 47 · CN 10/01 · #269 Alien Dictionary [Hard]
 * https://leetcode.com/problems/alien-dictionary/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/892/ (LintCode yêu cầu thứ tự nhỏ nhất theo từ điển, khác LeetCode một chút)
 *
 * words đã được sort theo bảng chữ cái của người ngoài hành tinh. Trả về thứ tự các chữ cái, nếu không hợp lệ thì trả về "".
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

function alienOrder(words) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => alienOrder(["wrt", "wrf", "er", "ett", "rftt"]), "wertf");
check("ex2", () => alienOrder(["z", "x"]), "zx");
check("ex3", () => alienOrder(["z", "x", "z"]), "");
check("ex4", () => alienOrder(["abc", "ab"]), "");
