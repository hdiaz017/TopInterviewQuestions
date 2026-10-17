/* Top K Frequent Elements

Given an integer array nums and an integer k, return the k most frequent elements within the array.

The test cases are generated such that the answer is always unique.

You may return the output in any order.

Example 1:

Input: nums = [1,2,2,3,3,3], k = 2

Output: [2,3] 
*/

export function topKFrequent(nums: number[], k: number): number[] {
   let map = new Map<number, number>();
   for (const num of nums) {
      map.set(num, (map.get(num) || 0) + 1);
   }

   return Array.from(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, k)
      .map((num) => num[0]);
}
export function topKFrequentON(nums: number[], k: number): number[] {
   let map = new Map<number, number>();
   for (const num of nums) {
      map.set(num, (map.get(num) || 0) + 1);
   }

   const buckets: number[][] = Array.from(
      { length: nums.length + 1 },
      () => [],
   );
   for (const [num, freq] of map) {
      buckets[freq].push(num);
   }

   const result: number[] = [];
   for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
      if (buckets[i].length > 0) {
         result.push(...buckets[i]);
      }
   }

   return result.slice(0, k);
}
