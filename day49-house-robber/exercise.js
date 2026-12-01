/**
 * Day 49 · T3 12/01 · #198 House Robber [Medium]
 * https://leetcode.com/problems/house-robber/
 *
 * Không được cướp 2 nhà liền kề. Trả về tổng tiền lớn nhất cướp được.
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

function rob(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => rob([1, 2, 3, 1]), 4);
check("ex2", () => rob([2, 7, 9, 3, 1]), 12);
