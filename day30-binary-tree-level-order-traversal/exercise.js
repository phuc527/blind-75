/**
 * Day 30 · CN 27/12 · #102 Binary Tree Level Order Traversal [Medium]
 * https://leetcode.com/problems/binary-tree-level-order-traversal/
 *
 * Trả về giá trị các node theo từng tầng, từ trái sang phải.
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

function levelOrder(root) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => levelOrder(toTree([3, 9, 20, null, null, 15, 7])), [
  [3],
  [9, 20],
  [15, 7],
]);
check("ex2", () => levelOrder(toTree([1])), [[1]]);
check("ex3", () => levelOrder(toTree([])), []);
