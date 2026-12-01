# Day 24 · Merge K Sorted Lists

[#23 · Hard](https://leetcode.com/problems/merge-k-sorted-lists/)

## Ý tưởng

Chia để trị: gộp từng cặp list (dùng lại bài Merge Two Sorted Lists), mỗi vòng số list giảm một nửa, tổng cộng log k vòng. Cách khác là dùng min-heap, nhưng JS không có sẵn heap.

## Độ phức tạp

Time O(N log k), N = tổng số node · Space O(k)

## Code

```js
function mergeKLists(lists) {
  if (lists.length === 0) return null;
  while (lists.length > 1) {
    const merged = [];
    for (let i = 0; i < lists.length; i += 2)
      merged.push(mergeTwo(lists[i], lists[i + 1] || null));
    lists = merged;
  }
  return lists[0];
}

function mergeTwo(a, b) {
  const dummy = new ListNode();
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}
```
