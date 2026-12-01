/**
 * Day 10 · T4 09/12 · #15 3Sum [Medium]
 * https://leetcode.com/problems/3sum/
 *
 * Tìm tất cả bộ ba [a,b,c] không trùng lặp trong nums có tổng = 0.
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

function threeSum(nums) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => sortGroups(threeSum([-1, 0, 1, 2, -1, -4])),
  sortGroups([
    [-1, -1, 2],
    [-1, 0, 1],
  ]),
);
check("ex2", () => threeSum([0, 1, 1]), []);
check("ex3", () => threeSum([0, 0, 0]), [[0, 0, 0]]);
