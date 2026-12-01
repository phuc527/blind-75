/**
 * Day 40 · T2 04/01 · #79 Word Search [Medium]
 * https://leetcode.com/problems/word-search/
 *
 * Từ word có ghép được từ các ô kề nhau (ngang/dọc, mỗi ô dùng 1 lần) trong bảng không?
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

function exist(board, word) {
  // code của m ở đây
}

// ---- Tests ----
const B = () => [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];
check("ex1", () => exist(B(), "ABCCED"), true);
check("ex2", () => exist(B(), "SEE"), true);
check("ex3", () => exist(B(), "ABCB"), false);
