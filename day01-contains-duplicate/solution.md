# Day 1 · Contains Duplicate

[#217 · Easy](https://leetcode.com/problems/contains-duplicate/)

## Ý tưởng

Bỏ hết vào Set. Nếu có trùng thì size của Set sẽ nhỏ hơn độ dài mảng.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}
```
