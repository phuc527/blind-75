/**
 * Day 23 · CN 20/12 · #141 Linked List Cycle [Easy]
 * https://leetcode.com/problems/linked-list-cycle/
 *
 * Linked list có chu trình không? Yêu cầu O(1) memory.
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

function hasCycle(head) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const h = toList([3, 2, 0, -4]);
    h.next.next.next.next = h.next;
    return hasCycle(h);
  },
  true,
);
check(
  "ex2",
  () => {
    const h = toList([1, 2]);
    h.next.next = h;
    return hasCycle(h);
  },
  true,
);
check("ex3", () => hasCycle(toList([1])), false);
