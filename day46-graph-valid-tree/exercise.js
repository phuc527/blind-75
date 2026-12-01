/**
 * Day 46 · CN 10/01 · #261 Graph Valid Tree [Medium]
 * https://leetcode.com/problems/graph-valid-tree/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/178/
 *
 * n node (0..n-1) và edges vô hướng. Các cạnh này có tạo thành một cây hợp lệ không?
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

function validTree(n, edges) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    validTree(5, [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 4],
    ]),
  true,
);
check(
  "ex2",
  () =>
    validTree(5, [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 3],
      [1, 4],
    ]),
  false,
);
check(
  "ex3",
  () =>
    validTree(4, [
      [0, 1],
      [2, 3],
    ]),
  false,
);
