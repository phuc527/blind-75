/**
 * Day 45 · T7 09/01 · #323 Number of Connected Components in an Undirected Graph [Medium]
 * https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/3651/
 *
 * Đồ thị vô hướng n node (0..n-1) với danh sách edges. Đếm số thành phần liên thông.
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

function countComponents(n, edges) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    countComponents(5, [
      [0, 1],
      [1, 2],
      [3, 4],
    ]),
  2,
);
check(
  "ex2",
  () =>
    countComponents(5, [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ]),
  1,
);
