# Day 21 · Reorder List

[#143 · Medium](https://leetcode.com/problems/reorder-list/)

## Ý tưởng

Gồm 3 bài nhỏ: (1) tìm giữa list bằng slow/fast, (2) đảo nửa sau, (3) xen kẽ 2 nửa.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function reorderList(head) {
  // 1. find middle
  let slow = head;
  let fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 2. reverse second half
  let prev = null;
  let cur = slow.next;
  slow.next = null;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  // 3. interleave
  let a = head;
  let b = prev;
  while (b) {
    const an = a.next;
    const bn = b.next;
    a.next = b;
    b.next = an;
    a = an;
    b = bn;
  }
}
```
