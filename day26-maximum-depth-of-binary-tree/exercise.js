/**
 * Day 26 · T4 23/12 · #104 Maximum Depth of Binary Tree [Easy]
 * https://leetcode.com/problems/maximum-depth-of-binary-tree/
 *
 * Trả về độ sâu lớn nhất của cây (số node trên đường dài nhất từ root tới lá).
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

function maxDepth(root) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxDepth(toTree([3, 9, 20, null, null, 15, 7])), 3);
check("ex2", () => maxDepth(toTree([1, null, 2])), 2);
check("ex3", () => maxDepth(toTree([])), 0);
