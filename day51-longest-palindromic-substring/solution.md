# Day 51 · Longest Palindromic Substring

[#5 · Medium](https://leetcode.com/problems/longest-palindromic-substring/)

## Ý tưởng

Mở rộng từ tâm: thử mỗi vị trí làm tâm, với cả tâm lẻ (i, i) và tâm chẵn (i, i+1), rồi mở rộng ra 2 bên khi còn đối xứng.

## Độ phức tạp

Time O(n²) · Space O(1)

## Code

```js
function longestPalindrome(s) {
  let start = 0;
  let maxLen = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--;
      r++;
    }
    if (r - l - 1 > maxLen) {
      maxLen = r - l - 1;
      start = l + 1;
    }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(start, start + maxLen);
}
```
