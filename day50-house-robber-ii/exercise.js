/**
 * Day 50 · T4 13/01 · #213 House Robber II [Medium]
 * https://leetcode.com/problems/house-robber-ii/
 *
 * Như House Robber nhưng các nhà xếp thành vòng tròn (nhà đầu kề nhà cuối).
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
check("ex1", () => rob([2, 3, 2]), 3);
check("ex2", () => rob([1, 2, 3, 1]), 4);
check("ex3", () => rob([1, 2, 3]), 3);
check("ex4", () => rob([5]), 5);
