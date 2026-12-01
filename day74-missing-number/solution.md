# Day 74 · Missing Number

[#268 · Easy](https://leetcode.com/problems/missing-number/)

## Ý tưởng

XOR tất cả các chỉ số 0..n với tất cả giá trị trong mảng. Số nào có mặt ở cả 2 bên thì triệt tiêu, chỉ còn lại số bị thiếu. Cách khác: n(n+1)/2 - sum.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function missingNumber(nums) {
  let x = nums.length;
  for (let i = 0; i < nums.length; i++) x ^= i ^ nums[i];
  return x;
}
```
