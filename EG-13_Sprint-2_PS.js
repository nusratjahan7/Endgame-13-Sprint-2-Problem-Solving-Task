// 1. Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// 2. Find Maximum
function findMax(nums) {
    return Math.max(...nums);
}

// 3. Check for Palindrome
function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

// 4. Sum Array Elements
function sumArray(nums) {
    return nums.reduce((sum, n) => sum + n, 0);
}

// 5. Count Vowels
function countVowels(str) {
    const matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}

// 6. Two Sum
function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

// 7. Flatten a Nested Array
function flattenArray(arr) {
    return arr.reduce((flat, item) => {
        return flat.concat(Array.isArray(item) ? flattenArray(item) : item);
    }, []);
}

// 8. Group Anagrams
function groupAnagrams(strs) {
    const map = new Map();
    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(str);
    }
    return Array.from(map.values());
}

// 9. Longest Substring Without Repeating Characters
function lengthOfLongestSubstring(s) {
    const seen = new Map();
    let maxLen = 0;
    let start = 0;
    for (let end = 0; end < s.length; end++) {
        const char = s[end];
        if (seen.has(char) && seen.get(char) >= start) {
            start = seen.get(char) + 1;
        }
        seen.set(char, end);
        maxLen = Math.max(maxLen, end - start + 1);
    }
    return maxLen;
}

// 10. Deep Clone an Object
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (Array.isArray(obj)) return obj.map(item => deepClone(item));
    const clone = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            clone[key] = deepClone(obj[key]);
        }
    }
    return clone;
}