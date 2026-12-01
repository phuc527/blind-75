/**
 * Day 39 · CN 03/01 · #295 Find Median from Data Stream [Hard]
 * https://leetcode.com/problems/find-median-from-data-stream/
 *
 * addNum(num) thêm số vào, findMedian() trả về trung vị của các số đã thêm.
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

class MedianFinder {
  constructor() {}

  addNum(num) {}

  findMedian() {}
}

// ---- Tests ----
check(
  "ex1",
  () => {
    const mf = new MedianFinder();
    mf.addNum(1);
    mf.addNum(2);
    const a = mf.findMedian();
    mf.addNum(3);
    return [a, mf.findMedian()];
  },
  [1.5, 2],
);
check(
  "ex2",
  () => {
    const mf = new MedianFinder();
    [5, 15, 1, 3].forEach((x) => mf.addNum(x));
    return mf.findMedian();
  },
  4,
);
