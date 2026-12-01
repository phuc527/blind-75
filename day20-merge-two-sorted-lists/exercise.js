/**
 * Day 20 · T6 18/12 · #21 Merge Two Sorted Lists [Easy]
 * https://leetcode.com/problems/merge-two-sorted-lists/
 *
 * Gộp 2 linked list đã sort thành 1 list đã sort.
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

function mergeTwoLists(list1, list2) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => fromList(mergeTwoLists(toList([1, 2, 4]), toList([1, 3, 4]))),
  [1, 1, 2, 3, 4, 4],
);
check("ex2", () => fromList(mergeTwoLists(toList([]), toList([]))), []);
check("ex3", () => fromList(mergeTwoLists(toList([]), toList([0]))), [0]);
