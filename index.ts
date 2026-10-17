import { hasDuplicate } from './Arrays & Hashing/Contains_Duplicate';
import { decode, encode } from './Arrays & Hashing/encodeDecode';
import { groupAnagrams } from './Arrays & Hashing/Group_Anagrams';
import { productExceptSelf } from './Arrays & Hashing/ProductOfArrayExceptSelf';
import { topKFrequentON } from './Arrays & Hashing/TopK_Frequent_Elements';
import { twoSum } from './Arrays & Hashing/Two_Sum';
import { isAnagram } from './Arrays & Hashing/Valid_Anagram';

// const nums = [1, 2, 3, 3];
// console.log('has duplicate', hasDuplicate(nums));
// console.log('---------------------------------');
//
// // ---------------------------------

// const s = 'racecar';
// const t = 'carrace';
// console.log('is anagram', isAnagram(s, t));
// console.log('---------------------------------');

// const nums = [3, 4, 5, 6];
// const target = 7;
// console.log('two sum', twoSum(nums, target));
// console.log('---------------------------------');

// const strs = ['act', 'pots', 'tops', 'cat', 'stop', 'hat'];
// console.log(groupAnagrams(strs));
// console.log('---------------------------------');

// const nums = [7, 7],
// const nums = [1, 2, 2, 3, 3, 3],
//    k = 1;
// console.log(topKFrequentON(nums, k));
// console.log('---------------------------------');

// const strs = ['Hello', 'World'];
// const encodedStr = encode(strs);
// console.log(decode(encodedStr));
// console.log('---------------------------------');

const nums = [1, 2, 4, 6];
console.log(productExceptSelf(nums));
