/**
 * Day 35 · T5 31/12 · #297 Serialize and Deserialize Binary Tree [Hard]
 * https://leetcode.com/problems/serialize-and-deserialize-binary-tree/
 *
 * Viết serialize(root) → string và deserialize(string) → cây, sao cho khôi phục được đúng cây ban đầu.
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

function serialize(root) {
  // code của m ở đây
}

function deserialize(data) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => fromTree(deserialize(serialize(toTree([1, 2, 3, null, null, 4, 5])))),
  [1, 2, 3, null, null, 4, 5],
);
check("ex2", () => fromTree(deserialize(serialize(toTree([])))), []);
check(
  "ex3",
  () => fromTree(deserialize(serialize(toTree([-1, 0, 1])))),
  [-1, 0, 1],
);
