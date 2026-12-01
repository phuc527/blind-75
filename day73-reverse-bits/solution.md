# Day 73 · Reverse Bits

[#190 · Easy](https://leetcode.com/problems/reverse-bits/)

## Ý tưởng

Làm 32 lần: dịch res sang trái rồi OR với bit cuối của n, sau đó dịch n sang phải. Trong JS, kết quả cần >>> 0 để thành số không dấu.

## Độ phức tạp

Time O(1) · Space O(1)

## Code

```js
function reverseBits(n) {
  let res = 0;
  for (let i = 0; i < 32; i++) {
    res = (res << 1) | (n & 1);
    n >>>= 1;
  }
  return res >>> 0;
}
```
