# Day 9 · Valid Palindrome

[#125 · Easy](https://leetcode.com/problems/valid-palindrome/)

## Ý tưởng

Two pointers từ 2 đầu: bỏ qua ký tự không phải chữ/số, so sánh sau khi lowercase.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function isPalindrome(s) {
  const isAlnum = (c) => /[a-z0-9]/i.test(c);
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    if (!isAlnum(s[l])) l++;
    else if (!isAlnum(s[r])) r--;
    else {
      if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
      l++;
      r--;
    }
  }
  return true;
}
```
