/**
 * Day 43 · T5 07/01 · #417 Pacific Atlantic Water Flow [Medium]
 * https://leetcode.com/problems/pacific-atlantic-water-flow/
 *
 * Pacific giáp cạnh trên và trái, Atlantic giáp cạnh dưới và phải. Nước chảy sang ô bên cạnh có độ cao ≤ ô hiện tại. Trả về các ô chảy được ra cả 2 đại dương.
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

function pacificAtlantic(heights) {
  // code của m ở đây
}

// ---- Tests ----
check(
  "ex1",
  () =>
    sortRows(
      pacificAtlantic([
        [1, 2, 2, 3, 5],
        [3, 2, 3, 4, 4],
        [2, 4, 5, 3, 1],
        [6, 7, 1, 4, 5],
        [5, 1, 1, 2, 4],
      ]),
    ),
  sortRows([
    [0, 4],
    [1, 3],
    [1, 4],
    [2, 2],
    [3, 0],
    [3, 1],
    [4, 0],
  ]),
);
check("ex2", () => pacificAtlantic([[1]]), [[0, 0]]);
