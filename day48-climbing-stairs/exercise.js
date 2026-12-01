/**
 * Day 48 · T2 11/01 · #70 Climbing Stairs [Easy]
 * https://leetcode.com/problems/climbing-stairs/
 *
 * Leo n bậc, mỗi lần đi 1 hoặc 2 bậc. Có bao nhiêu cách leo?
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

function climbStairs(n) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => climbStairs(2), 2);
check("ex2", () => climbStairs(3), 3);
check("ex3", () => climbStairs(5), 8);
