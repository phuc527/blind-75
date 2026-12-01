/**
 * Day 19 · T5 17/12 · #206 Reverse Linked List [Easy]
 * https://leetcode.com/problems/reverse-linked-list/
 *
 * Đảo ngược singly linked list, trả về head mới. (ListNode: { val, next })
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

function reverseList(head) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => fromList(reverseList(toList([1, 2, 3, 4, 5]))),
  [5, 4, 3, 2, 1],
);
check("ex2", () => fromList(reverseList(toList([1, 2]))), [2, 1]);
check("ex3", () => fromList(reverseList(toList([]))), []);
