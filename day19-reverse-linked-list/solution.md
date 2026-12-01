# Day 19 · Reverse Linked List

[#206 · Easy](https://leetcode.com/problems/reverse-linked-list/)

## Ý tưởng

Duyệt list với 3 biến prev, cur, next. Mỗi bước đảo chiều con trỏ cur.next về prev.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function reverseList(head) {
  let prev = null;
  let cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}
```
