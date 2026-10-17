/* Valid Anagram

Given two strings s and t, return true if the two strings are anagrams of each other, otherwise return false.

Two strings are anagrams if they contain the same characters, with each character appearing the same number of times, regardless of order.

Example 1:

Input: s = "racecar", t = "carrace"

Output: true
______________________________

Example 2:

Input: s = "jar", t = "jam"

Output: false
______________________________

Example 3:

Input: s = "x", t = "x"

Output: true
*/

export function isAnagramOptimized(s: string, t: string): boolean {
   //    Si no son del mismo length es false
   if (s.length !== t.length) return false;

   const charCount = new Map<string, number>();

   //    Se llena el Map con los dos strings. Uno suma y el otro resta para que queden en 0
   for (let i = 0; i < s.length; i++) {
      charCount.set(s[i], (charCount.get(s[i]) || 0) + 1);
      charCount.set(t[i], (charCount.get(t[i]) || 0) - 1);
   }

   //    Se checa si los valores del Map son 0
   for (const count of charCount.values()) {
      if (count !== 0) return false;
   }

   return true;
}

export function isAnagram(s: string, t: string): boolean {
   if (s.length !== t.length) return false;
   const sMap = new Map();
   const tMap = new Map();

   for (let i = 0; i < s.length; i++) {
      sMap.set(s[i], (sMap.get(s[i]) || 0) + 1);
      tMap.set(t[i], (tMap.get(t[i]) || 0) + 1);
   }

   for (const [key, value] of sMap) {
      if (tMap.get(key) !== value) return false;
   }

   return true;
}
