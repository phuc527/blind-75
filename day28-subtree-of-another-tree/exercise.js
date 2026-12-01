/**
 * Day 28 · T6 25/12 · #572 Subtree of Another Tree [Easy]
 * https://leetcode.com/problems/subtree-of-another-tree/
 *
 * subRoot có phải là cây con của root không (giống hệt một node của root cùng toàn bộ con cháu của nó)?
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

function isSubtree(root, subRoot) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => isSubtree(toTree([3, 4, 5, 1, 2]), toTree([4, 1, 2])), true);
check(
  "ex2",
  () =>
    isSubtree(
      toTree([3, 4, 5, 1, 2, null, null, null, null, 0]),
      toTree([4, 1, 2]),
    ),
  false,
);
