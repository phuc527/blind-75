/**
 * Day 38 · CN 03/01 · #212 Word Search II [Hard]
 * https://leetcode.com/problems/word-search-ii/
 *
 * Cho bảng ký tự và danh sách words. Trả về các từ ghép được bằng các ô kề nhau (mỗi ô dùng 1 lần cho mỗi từ).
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

function findWords(board, words) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    findWords(
      [
        ["o", "a", "a", "n"],
        ["e", "t", "a", "e"],
        ["i", "h", "k", "r"],
        ["i", "f", "l", "v"],
      ],
      ["oath", "pea", "eat", "rain"],
    ).sort(),
  ["eat", "oath"],
);
check(
  "ex2",
  () =>
    findWords(
      [
        ["a", "b"],
        ["c", "d"],
      ],
      ["abcb"],
    ),
  [],
);
