/**
 * Day 44 · T6 08/01 · #207 Course Schedule [Medium]
 * https://leetcode.com/problems/course-schedule/
 *
 * prerequisites[i] = [a, b] nghĩa là phải học b trước a. Có học hết được numCourses môn không?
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

function canFinish(numCourses, prerequisites) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => canFinish(2, [[1, 0]]), true);
check(
  "ex2",
  () =>
    canFinish(2, [
      [1, 0],
      [0, 1],
    ]),
  false,
);
check(
  "ex3",
  () =>
    canFinish(3, [
      [1, 0],
      [2, 1],
    ]),
  true,
);
