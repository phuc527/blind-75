/**
 * Day 55 · CN 17/01 · #152 Maximum Product Subarray [Medium]
 * https://leetcode.com/problems/maximum-product-subarray/
 *
 * Trả về tích lớn nhất của một mảng con liên tiếp.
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

function maxProduct(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxProduct([2, 3, -2, 4]), 6);
check("ex2", () => maxProduct([-2, 0, -1]), 0);
check("ex3", () => maxProduct([-2, 3, -4]), 24);
