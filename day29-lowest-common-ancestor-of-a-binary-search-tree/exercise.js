/**
 * Day 29 · T7 26/12 · #235 Lowest Common Ancestor of a BST [Medium]
 * https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
 *
 * Cho BST và 2 node p, q. Tìm tổ tiên chung thấp nhất (một node có thể là tổ tiên của chính nó).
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

function lowestCommonAncestor(root, p, q) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const r = toTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
    return lowestCommonAncestor(r, findNode(r, 2), findNode(r, 8)).val;
  },
  6,
);
check(
  "ex2",
  () => {
    const r = toTree([6, 2, 8, 0, 4, 7, 9, null, null, 3, 5]);
    return lowestCommonAncestor(r, findNode(r, 2), findNode(r, 4)).val;
  },
  2,
);
