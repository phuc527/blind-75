/**
 * Day 66 · T4 27/01 · #252 Meeting Rooms [Easy]
 * https://leetcode.com/problems/meeting-rooms/
 * Premium. Bản miễn phí: https://www.lintcode.com/problem/920/ (LintCode dùng object Interval {start, end})
 *
 * Một người có tham gia được hết các cuộc họp không (không có 2 cuộc họp chồng nhau)?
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

function canAttendMeetings(intervals) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    canAttendMeetings([
      [0, 30],
      [5, 10],
      [15, 20],
    ]),
  false,
);
check(
  "ex2",
  () =>
    canAttendMeetings([
      [7, 10],
      [2, 4],
    ]),
  true,
);
