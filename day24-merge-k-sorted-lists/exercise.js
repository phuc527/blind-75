/**
 * Day 24 · T2 21/12 · #23 Merge K Sorted Lists [Hard]
 * https://leetcode.com/problems/merge-k-sorted-lists/
 *
 * Gộp k linked list đã sort thành 1 list đã sort.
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

function mergeKLists(lists) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    fromList(
      mergeKLists(
        [
          [1, 4, 5],
          [1, 3, 4],
          [2, 6],
        ].map(toList),
      ),
    ),
  [1, 1, 2, 3, 4, 4, 5, 6],
);
check("ex2", () => fromList(mergeKLists([])), []);
check("ex3", () => fromList(mergeKLists([[]].map(toList))), []);
