# Day 70 · Rotate Image

[#48 · Medium](https://leetcode.com/problems/rotate-image/)

## Ý tưởng

Xoay 90° = chuyển vị (đổi matrix[i][j] với matrix[j][i]) rồi đảo ngược từng hàng.

## Độ phức tạp

Time O(n²) · Space O(1)

## Code

```js
function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++)
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
  }
  for (const row of matrix) row.reverse();
}
```
