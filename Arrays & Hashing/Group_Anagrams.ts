/*Group Anagrams

Given an array of strings strs, group all anagrams together into sublists. You may return the output in any order.

An anagram is a string that contains the exact same characters as another string, but the order of the characters can be different.

Example 1:

Input: strs = ["act","pots","tops","cat","stop","hat"]

Output: [["hat"],["act", "cat"],["stop", "pots", "tops"]]

Example 2:

Input: strs = ["x"]

Output: [["x"]]

Example 3:

Input: strs = [""]

Output: [[""]]*/

export function groupAnagrams(strs: string[]): string[][] {
   let map = new Map<string, string[]>();

   for (let str of strs) {
      let sortedStr = str.split('').sort().join('');
      if (!map.has(sortedStr)) {
         map.set(sortedStr, [str]);
      } else {
         map.get(sortedStr)?.push(str);
      }
   }

   return Array.from(map.values());
}
