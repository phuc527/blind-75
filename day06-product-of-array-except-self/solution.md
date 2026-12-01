# Day 6 · Product of Array Except Self

[#238 · Medium](https://leetcode.com/problems/product-of-array-except-self/)

## Ý tưởng

answer[i] = (tích bên trái) × (tích bên phải). Lượt 1 đi từ trái ghi prefix vào res, lượt 2 đi từ phải nhân thêm suffix.

## Độ phức tạp

Time O(n) · Space O(1) (không tính mảng output)

## Code

```js
function productExceptSelf(nums) {
  const n = nums.length;
  const res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    res[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    res[i] *= suffix;
    suffix *= nums[i];
  }
  return res;
}
```
