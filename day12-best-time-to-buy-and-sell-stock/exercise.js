/**
 * Day 12 · T6 11/12 · #121 Best Time to Buy and Sell Stock [Easy]
 * https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 *
 * prices[i] là giá ngày i. Mua 1 lần, bán 1 lần sau đó. Trả về lợi nhuận lớn nhất (0 nếu không lời).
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

function maxProfit(prices) {
  // code của m ở đây
}

// ---- Tests ----
check("ex1", () => maxProfit([7, 1, 5, 3, 6, 4]), 5);
check("ex2", () => maxProfit([7, 6, 4, 3, 1]), 0);
