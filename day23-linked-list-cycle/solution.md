# Day 23 · Linked List Cycle

[#141 · Easy](https://leetcode.com/problems/linked-list-cycle/)

## Ý tưởng

Thuật toán Floyd (rùa và thỏ): slow đi 1 bước, fast đi 2 bước. Có chu trình thì 2 con trỏ sẽ gặp nhau.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
```
