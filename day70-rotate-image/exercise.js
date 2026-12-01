/**
 * Day 70 · CN 31/01 · #48 Rotate Image [Medium]
 * https://leetcode.com/problems/rotate-image/
 *
 * Xoay ma trận n×n 90° theo chiều kim đồng hồ, sửa trực tiếp trên ma trận.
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

function rotate(matrix) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const m = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    rotate(m);
    return m;
  },
  [
    [7, 4, 1],
    [8, 5, 2],
    [9, 6, 3],
  ],
);
check(
  "ex2",
  () => {
    const m = [
      [5, 1, 9, 11],
      [2, 4, 8, 10],
      [13, 3, 6, 7],
      [15, 14, 12, 16],
    ];
    rotate(m);
    return m;
  },
  [
    [15, 13, 2, 5],
    [14, 3, 4, 1],
    [12, 6, 8, 9],
    [16, 7, 10, 11],
  ],
);
