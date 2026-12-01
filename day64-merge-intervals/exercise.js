/**
 * Day 64 · T2 25/01 · #56 Merge Intervals [Medium]
 * https://leetcode.com/problems/merge-intervals/
 *
 * Gộp tất cả các interval chồng nhau.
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

function merge(intervals) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    merge([
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ]),
  [
    [1, 6],
    [8, 10],
    [15, 18],
  ],
);
check(
  "ex2",
  () =>
    merge([
      [1, 4],
      [4, 5],
    ]),
  [[1, 5]],
);
check(
  "ex3",
  () =>
    merge([
      [1, 4],
      [0, 4],
    ]),
  [[0, 4]],
);
