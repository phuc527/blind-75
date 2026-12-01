/**
 * Day 67 · T5 28/01 · #253 Meeting Rooms II [Medium]
 * https://leetcode.com/problems/meeting-rooms-ii/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/919/ (LintCode dùng object Interval {start, end})
 *
 * Cần ít nhất bao nhiêu phòng họp để tổ chức hết các cuộc họp?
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

function minMeetingRooms(intervals) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    minMeetingRooms([
      [0, 30],
      [5, 10],
      [15, 20],
    ]),
  2,
);
check(
  "ex2",
  () =>
    minMeetingRooms([
      [7, 10],
      [2, 4],
    ]),
  1,
);
check(
  "ex3",
  () =>
    minMeetingRooms([
      [1, 5],
      [2, 6],
      [3, 7],
    ]),
  3,
);
