/**
 * Day 21 · T7 19/12 · #143 Reorder List [Medium]
 * https://leetcode.com/problems/reorder-list/
 *
 * L0→L1→…→Ln thành L0→Ln→L1→Ln-1→… Sửa trực tiếp trên list, không trả về gì.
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

function reorderList(head) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const h = toList([1, 2, 3, 4]);
    reorderList(h);
    return fromList(h);
  },
  [1, 4, 2, 3],
);
check(
  "ex2",
  () => {
    const h = toList([1, 2, 3, 4, 5]);
    reorderList(h);
    return fromList(h);
  },
  [1, 5, 2, 4, 3],
);
