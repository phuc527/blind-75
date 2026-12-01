/**
 * Day 69 · T7 30/01 · #54 Spiral Matrix [Medium]
 * https://leetcode.com/problems/spiral-matrix/
 *
 * Trả về các phần tử của ma trận theo thứ tự xoắn ốc theo chiều kim đồng hồ.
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

function spiralOrder(matrix) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    spiralOrder([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ]),
  [1, 2, 3, 6, 9, 8, 7, 4, 5],
);
check(
  "ex2",
  () =>
    spiralOrder([
      [1, 2, 3, 4],
      [5, 6, 7, 8],
      [9, 10, 11, 12],
    ]),
  [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7],
);
