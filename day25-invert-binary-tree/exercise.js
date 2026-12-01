/**
 * Day 25 · T3 22/12 · #226 Invert Binary Tree [Easy]
 * https://leetcode.com/problems/invert-binary-tree/
 *
 * Lật cây nhị phân (đổi trái phải ở mọi node), trả về root. (TreeNode: { val, left, right })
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

function invertTree(root) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => fromTree(invertTree(toTree([4, 2, 7, 1, 3, 6, 9]))),
  [4, 7, 2, 9, 6, 3, 1],
);
check("ex2", () => fromTree(invertTree(toTree([2, 1, 3]))), [2, 3, 1]);
check("ex3", () => fromTree(invertTree(toTree([]))), []);
