/**
 * Day 62 · CN 24/01 · #55 Jump Game [Medium]
 * https://leetcode.com/problems/jump-game/
 *
 * nums[i] là số bước nhảy tối đa từ ô i. Từ ô 0 có tới được ô cuối không?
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

function canJump(nums) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => canJump([2, 3, 1, 1, 4]), true);
check("ex2", () => canJump([3, 2, 1, 0, 4]), false);
