/**
 * Day 42 · T4 06/01 · #133 Clone Graph [Medium]
 * https://leetcode.com/problems/clone-graph/
 *
 * Deep copy một đồ thị vô hướng liên thông. Node: { val, neighbors } (tạo bằng new GraphNode(val)).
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

function cloneGraph(node) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const g = toGraph([
      [2, 4],
      [1, 3],
      [2, 4],
      [1, 3],
    ]);
    const c = cloneGraph(g);
    return [c !== g, fromGraph(c)];
  },
  [
    true,
    [
      [2, 4],
      [1, 3],
      [2, 4],
      [1, 3],
    ],
  ],
);
check("ex2", () => fromGraph(cloneGraph(toGraph([[]]))), [[]]);
check("ex3", () => fromGraph(cloneGraph(null)), []);
