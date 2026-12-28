/**
 * Day 6 · CN 06/12 · #238 Product of Array Except Self [Medium]
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Trả về mảng answer với answer[i] = tích tất cả phần tử trừ nums[i]. Không dùng phép chia, O(n).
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

function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) {
    res[i] = left; // tích các số bên trái i
    left *= nums[i];
  }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= right; // nhân thêm tích các số bên phải i
    right *= nums[i];
  }
  return res;
}

// ---- Tests ----
check("ex1", () => productExceptSelf([1, 2, 3, 4]), [24, 12, 8, 6]);
check("ex2", () => productExceptSelf([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]);
