/**
 * Day 65 · T3 26/01 · #435 Non-overlapping Intervals [Medium]
 * https://leetcode.com/problems/non-overlapping-intervals/
 *
 * Xóa ít interval nhất để các interval còn lại không chồng nhau. Trả về số interval cần xóa.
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

function eraseOverlapIntervals(intervals) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    eraseOverlapIntervals([
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ]),
  1,
);
check(
  "ex2",
  () =>
    eraseOverlapIntervals([
      [1, 2],
      [1, 2],
      [1, 2],
    ]),
  2,
);
check(
  "ex3",
  () =>
    eraseOverlapIntervals([
      [1, 2],
      [2, 3],
    ]),
  0,
);
