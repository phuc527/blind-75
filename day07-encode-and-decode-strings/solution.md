# Day 7 · Encode and Decode Strings

[#271 · Medium](https://leetcode.com/problems/encode-and-decode-strings/)

## Ý tưởng

Ghi độ dài trước mỗi chuỗi: "4#lint4#code". Khi decode, đọc số đến dấu '#' rồi cắt đúng len ký tự, nên chuỗi có chứa '#' cũng không sao.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function encode(strs) {
  return strs.map((s) => s.length + "#" + s).join("");
}

function decode(s) {
  const res = [];
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (s[j] !== "#") j++;
    const len = Number(s.slice(i, j));
    res.push(s.slice(j + 1, j + 1 + len));
    i = j + 1 + len;
  }
  return res;
}
```
