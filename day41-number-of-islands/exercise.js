/**
 * Day 41 · T3 05/01 · #200 Number of Islands [Medium]
 * https://leetcode.com/problems/number-of-islands/
 *
 * Lưới gồm "1" (đất) và "0" (nước). Đếm số đảo (các ô đất nối nhau theo chiều ngang/dọc).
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

function numIslands(grid) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    numIslands([
      ["1", "1", "1", "1", "0"],
      ["1", "1", "0", "1", "0"],
      ["1", "1", "0", "0", "0"],
      ["0", "0", "0", "0", "0"],
    ]),
  1,
);
check(
  "ex2",
  () =>
    numIslands([
      ["1", "1", "0", "0", "0"],
      ["1", "1", "0", "0", "0"],
      ["0", "0", "1", "0", "0"],
      ["0", "0", "0", "1", "1"],
    ]),
  3,
);
