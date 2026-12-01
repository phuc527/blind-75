/**
 * Day 22 · CN 20/12 · #19 Remove Nth Node From End of List [Medium]
 * https://leetcode.com/problems/remove-nth-node-from-end-of-list/
 *
 * Xóa node thứ n tính từ cuối list, trả về head. Làm trong 1 lượt duyệt.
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

function removeNthFromEnd(head, n) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => fromList(removeNthFromEnd(toList([1, 2, 3, 4, 5]), 2)),
  [1, 2, 3, 5],
);
check("ex2", () => fromList(removeNthFromEnd(toList([1]), 1)), []);
check("ex3", () => fromList(removeNthFromEnd(toList([1, 2]), 1)), [1]);
