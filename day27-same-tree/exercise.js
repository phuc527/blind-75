/**
 * Day 27 · T5 24/12 · #100 Same Tree [Easy]
 * https://leetcode.com/problems/same-tree/
 *
 * 2 cây có giống hệt nhau về cấu trúc và giá trị không?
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

function isSameTree(p, q) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isSameTree(toTree([1, 2, 3]), toTree([1, 2, 3])), true);
check("ex2", () => isSameTree(toTree([1, 2]), toTree([1, null, 2])), false);
check("ex3", () => isSameTree(toTree([1, 2, 1]), toTree([1, 1, 2])), false);
