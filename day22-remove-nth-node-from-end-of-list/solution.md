# Day 22 · Remove Nth Node From End of List

[#19 · Medium](https://leetcode.com/problems/remove-nth-node-from-end-of-list/)

## Ý tưởng

Cho fast đi trước n+1 bước tính từ dummy, rồi fast và slow cùng đi. Khi fast hết list thì slow đứng ngay trước node cần xóa. Dummy giúp xử lý trường hợp xóa head.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy;
  let slow = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next;
  while (fast) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}
```
