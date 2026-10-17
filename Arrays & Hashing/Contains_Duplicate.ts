/* Contains Duplicate

Given an integer array nums, return true if any value appears more than once in the array, otherwise return false.

Example 1:

Input: nums = [1, 2, 3, 3]

Output: true


Example 2:

Input: nums = [1, 2, 3, 4]

Output: false */

export function hasDuplicate(nums: number[]): boolean {
   const numSet = new Set();
   for (let num of nums) {
      if (numSet.has(num)) return true;
      numSet.add(num);
   }
   return false;
}
