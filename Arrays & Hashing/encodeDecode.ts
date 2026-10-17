/* Encode and Decode Strings

Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings.

Machine 1 (sender) has the function:

String encode(List<String> strs) {
    // ... your code
    return encoded_string;
}

Machine 2 (receiver) has the function:

List<String> decode(String encoded_string) {
    // ... your code
    return decoded_strs;
}

So Machine 1 does:

String encoded_string = encode(strs);

and Machine 2 does:

List<String> decoded_strs = decode(encoded_string);

decoded_strs in Machine 2 should be the same as the input strs in Machine 1.

Implement the encode and decode methods.

Example 1:

Input: strs = ["Hello","World"]

Output: ["Hello","World"]

*/

export function encode(strs: string[]): string {
   let str = '';
   for (let word of strs) {
      str += `${word.length}#${word}`;
   }

   return str;
}

export function decode(str: string): string[] {
   console.log(str);
   let result: string[] = [];
   let i = 0;
   while (i < str.length) {
      let delimiter = str.indexOf('#', i);

      let length = parseInt(str.substring(i, delimiter), 10);

      i = delimiter + 1;

      result.push(str.substring(i, i + length));
      i += length;
   }
   return result;
}
