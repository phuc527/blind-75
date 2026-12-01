/**
 * Day 68 · T6 29/01 · #73 Set Matrix Zeroes [Medium]
 * https://leetcode.com/problems/set-matrix-zeroes/
 *
 * Nếu một ô bằng 0 thì đặt cả hàng và cột của nó về 0. Sửa trực tiếp trên ma trận, mục tiêu O(1) space.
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

function setZeroes(matrix) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const m = [
      [1, 1, 1],
      [1, 0, 1],
      [1, 1, 1],
    ];
    setZeroes(m);
    return m;
  },
  [
    [1, 0, 1],
    [0, 0, 0],
    [1, 0, 1],
  ],
);
check(
  "ex2",
  () => {
    const m = [
      [0, 1, 2, 0],
      [3, 4, 5, 2],
      [1, 3, 1, 5],
    ];
    setZeroes(m);
    return m;
  },
  [
    [0, 0, 0, 0],
    [0, 4, 5, 0],
    [0, 3, 1, 0],
  ],
);
