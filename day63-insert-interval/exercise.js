/**
 * Day 63 · CN 24/01 · #57 Insert Interval [Medium]
 * https://leetcode.com/problems/insert-interval/
 *
 * intervals đã sort và không chồng nhau. Chèn newInterval vào, gộp nếu chồng lên nhau, trả về danh sách mới.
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

function insert(intervals, newInterval) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    insert(
      [
        [1, 3],
        [6, 9],
      ],
      [2, 5],
    ),
  [
    [1, 5],
    [6, 9],
  ],
);
check(
  "ex2",
  () =>
    insert(
      [
        [1, 2],
        [3, 5],
        [6, 7],
        [8, 10],
        [12, 16],
      ],
      [4, 8],
    ),
  [
    [1, 2],
    [3, 10],
    [12, 16],
  ],
);
check("ex3", () => insert([], [5, 7]), [[5, 7]]);
