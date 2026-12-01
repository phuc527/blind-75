/**
 * Day 54 · CN 17/01 · #322 Coin Change [Medium]
 * https://leetcode.com/problems/coin-change/
 *
 * Số đồng xu ít nhất để tạo ra amount (mỗi loại xu dùng không giới hạn). Không tạo được thì trả về -1.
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

function coinChange(coins, amount) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => coinChange([1, 2, 5], 11), 3);
check("ex2", () => coinChange([2], 3), -1);
check("ex3", () => coinChange([1], 0), 0);
