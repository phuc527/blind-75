/**
 * Day 18 · T4 16/12 · #33 Search in Rotated Sorted Array [Medium]
 * https://leetcode.com/problems/search-in-rotated-sorted-array/
 *
 * Mảng tăng dần bị xoay. Trả về index của target, không có thì -1. Yêu cầu O(log n).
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

function search(nums, target) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => search([4, 5, 6, 7, 0, 1, 2], 0), 4);
check("ex2", () => search([4, 5, 6, 7, 0, 1, 2], 3), -1);
check("ex3", () => search([1], 0), -1);
check("ex4", () => search([3, 1], 1), 1);
