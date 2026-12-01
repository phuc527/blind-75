# Day 2 · Valid Anagram

[#242 · Easy](https://leetcode.com/problems/valid-anagram/)

## Ý tưởng

Đếm tần suất bằng mảng 26 phần tử: ký tự của s thì +1, ký tự của t thì -1. Anagram khi tất cả về 0.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    cnt[s.charCodeAt(i) - 97]++;
    cnt[t.charCodeAt(i) - 97]--;
  }
  return cnt.every((c) => c === 0);
}
```
