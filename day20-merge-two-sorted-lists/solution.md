# Day 20 · Merge Two Sorted Lists

[#21 · Easy](https://leetcode.com/problems/merge-two-sorted-lists/)

## Ý tưởng

Dùng node dummy làm đầu. Mỗi bước nối node nhỏ hơn vào đuôi, khi 1 list hết thì nối nguyên phần còn lại của list kia.

## Độ phức tạp

Time O(n + m) · Space O(1)

## Code

```js
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode();
  let tail = dummy;
  while (list1 && list2) {
    if (list1.val <= list2.val) {
      tail.next = list1;
      list1 = list1.next;
    } else {
      tail.next = list2;
      list2 = list2.next;
    }
    tail = tail.next;
  }
  tail.next = list1 || list2;
  return dummy.next;
}
```
