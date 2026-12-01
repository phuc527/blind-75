# Day 72 · Counting Bits

[#338 · Easy](https://leetcode.com/problems/counting-bits/)

## Ý tưởng

Dùng DP: bits[i] = bits[i >> 1] + (i & 1). Dịch phải 1 bit ra một số nhỏ hơn đã tính rồi, chỉ cần cộng thêm bit cuối.

## Độ phức tạp

Time O(n) · Space O(1) (không tính output)

## Code

```js
function countBits(n) {
  const res = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) res[i] = res[i >> 1] + (i & 1);
  return res;
}
```
