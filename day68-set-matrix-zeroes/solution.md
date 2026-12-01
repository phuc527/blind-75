# Day 68 · Set Matrix Zeroes

[#73 · Medium](https://leetcode.com/problems/set-matrix-zeroes/)

## Ý tưởng

Dùng chính hàng 0 và cột 0 làm cờ đánh dấu. Trước đó ghi nhớ riêng xem hàng 0 và cột 0 ban đầu có số 0 không, và xử lý chúng sau cùng.

## Độ phức tạp

Time O(m · n) · Space O(1)

## Code

```js
function setZeroes(matrix) {
  const m = matrix.length;
  const n = matrix[0].length;
  const firstRowZero = matrix[0].includes(0);
  const firstColZero = matrix.some((row) => row[0] === 0);
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++)
      if (matrix[i][0] === 0 || matrix[0][j] === 0) matrix[i][j] = 0;
  }
  if (firstRowZero) matrix[0].fill(0);
  if (firstColZero) for (let i = 0; i < m; i++) matrix[i][0] = 0;
}
```
