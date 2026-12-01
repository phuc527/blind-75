/**
 * Day 17 · T3 15/12 · #153 Find Minimum in Rotated Sorted Array [Medium]
 * https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
 *
 * Mảng tăng dần (không trùng) bị xoay. Tìm phần tử nhỏ nhất trong O(log n).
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

function findMin(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => findMin([3, 4, 5, 1, 2]), 1);
check("ex2", () => findMin([4, 5, 6, 7, 0, 1, 2]), 0);
check("ex3", () => findMin([11, 13, 15, 17]), 11);
