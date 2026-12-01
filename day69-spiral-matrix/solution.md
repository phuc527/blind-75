# Day 69 · Spiral Matrix

[#54 · Medium](https://leetcode.com/problems/spiral-matrix/)

## Ý tưởng

Giữ 4 biên top, bottom, left, right. Đi theo thứ tự phải → xuống → trái → lên, đi xong cạnh nào thì thu biên đó lại. Cần kiểm tra lại biên trước khi đi lượt trái và lượt lên.

## Độ phức tạp

Time O(m · n) · Space O(1) (không tính output)

## Code

```js
function spiralOrder(matrix) {
  const res = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);
    top++;
    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);
    right--;
    if (top <= bottom) {
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]);
      bottom--;
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);
      left++;
    }
  }
  return res;
}
```
