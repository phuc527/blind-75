# Day 52 · Palindromic Substrings

[#647 · Medium](https://leetcode.com/problems/palindromic-substrings/)

## Ý tưởng

Cùng cách mở rộng từ tâm như bài hôm qua: có 2n-1 tâm, mỗi lần mở rộng thành công là đếm được thêm 1 palindrome.

## Độ phức tạp

Time O(n²) · Space O(1)

## Code

```js
function countSubstrings(s) {
  let count = 0;
  for (let c = 0; c < 2 * s.length - 1; c++) {
    let l = c >> 1;
    let r = l + (c & 1);
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      count++;
      l--;
      r++;
    }
  }
  return count;
}
```
