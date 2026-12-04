// ============================================================
// JavaScript Practical - Arrays, Strings & Objects
// Run with:  node practical.js
// ============================================================

// ------------------------------------------------------------
// Q1) Array of Indian states. Remove names starting with vowels
//     using array.filter
// ------------------------------------------------------------
console.log("---------- Q1 ----------");

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const vowels = ["a", "e", "i", "o", "u"];

// keep a state only if its first letter is NOT a vowel
const statesWithoutVowelStart = states.filter(
  (state) => !vowels.includes(state[0].toLowerCase())
);

console.log("Original  :", states);
console.log("Filtered  :", statesWithoutVowelStart);


// ------------------------------------------------------------
// Q2) 'I love my India'  ->  'India my love I'
// ------------------------------------------------------------
console.log("\n---------- Q2 ----------");

let str = "I love my India";
// split into words -> reverse the word order -> join back with space
let reversedWords = str.split(" ").reverse().join(" ");

console.log("Input  :", str);
console.log("Output :", reversedWords);


// ------------------------------------------------------------
// Q3) 'INDIA' -> 'INDONESIA' using array.splice
// ------------------------------------------------------------
console.log("\n---------- Q3 ----------");

let string = "INDIA";
let letters = string.split(""); // ['I','N','D','I','A']

// at index 3, delete 0 items and insert O, N, E, S
letters.splice(3, 0, "O", "N", "E", "S");

let output = letters.join(""); // 'INDONESIA'
console.log("Input  :", string);
console.log("Output :", output);


// ------------------------------------------------------------
// Q4) Count vowels and consonants in a string (min 20 chars)
// ------------------------------------------------------------
console.log("\n---------- Q4 ----------");

function countVowelsAndConsonants(text) {
  let vowelCount = 0;
  let consonantCount = 0;

  for (let ch of text.toLowerCase()) {
    if (ch >= "a" && ch <= "z") {
      // it is a letter
      if ("aeiou".includes(ch)) {
        vowelCount++;
      } else {
        consonantCount++;
      }
    }
    // spaces, digits, symbols are ignored
  }
  return { vowelCount, consonantCount };
}

const sentence = "JavaScript is a very powerful language"; // > 20 characters
const result = countVowelsAndConsonants(sentence);

console.log("String     :", sentence);
console.log("Length     :", sentence.length);
console.log("Vowels     :", result.vowelCount);
console.log("Consonants :", result.consonantCount);


// ------------------------------------------------------------
// Q5) correctfn(string, wrong, correct) using string.replace
// ------------------------------------------------------------
console.log("\n---------- Q5 ----------");

function correctfn(sentence, wrong, correct) {
  // regex with 'g' flag so EVERY occurrence of the wrong word is replaced
  // (plain replace("x","y") only replaces the first match)
  return sentence.replace(new RegExp(wrong, "g"), correct);
}

let wrongSentence = "I am lerning JavaScript and I am lerning it daily";
console.log("Before :", wrongSentence);
console.log("After  :", correctfn(wrongSentence, "lerning", "learning"));


// ------------------------------------------------------------
// Q6) Numbers greater than 5 using array.filter
// ------------------------------------------------------------
console.log("\n---------- Q6 ----------");

const inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
const answer = inputArr.filter((num) => num > 5);

console.log("Input  :", inputArr);
console.log("Output :", answer); // [9, 10, 7]


// ------------------------------------------------------------
// Q7) Average of scores using array.map and array.reduce
// ------------------------------------------------------------
console.log("\n---------- Q7 ----------");

const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] },
];

const studentAverages = students.map((student) => {
  // reduce adds all scores into one total
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  return {
    name: student.name,
    average: total / student.scores.length,
  };
});

console.log(studentAverages);


// ------------------------------------------------------------
// Q8) Repeated sum of digits until a single digit remains
//     456 -> 4+5+6 = 15 -> 1+5 = 6
// ------------------------------------------------------------
console.log("\n---------- Q8 ----------");

function repeatedDigitSum(num) {
  while (num > 9) {
    let sum = 0;
    while (num > 0) {
      sum += num % 10;          // take the last digit
      num = Math.floor(num / 10); // remove the last digit
    }
    num = sum; // repeat with the new sum
  }
  return num;
}

console.log("456   ->", repeatedDigitSum(456));   // 6
console.log("9875  ->", repeatedDigitSum(9875));  // 29 -> 11 -> 2
console.log("7     ->", repeatedDigitSum(7));     // 7


// ------------------------------------------------------------
// Q9) Count number of words in a paragraph
// ------------------------------------------------------------
console.log("\n---------- Q9 ----------");

function countWords(paragraph) {
  // trim() removes spaces at the ends
  // split(/\s+/) splits on one or more spaces/newlines/tabs
  // filter(Boolean) removes empty strings (when paragraph is empty)
  return paragraph.trim().split(/\s+/).filter(Boolean).length;
}

const paragraph =
  "JavaScript is a popular programming language.   It is used to build websites and apps.";
console.log("Paragraph  :", paragraph);
console.log("Word count :", countWords(paragraph)); // 14


// ------------------------------------------------------------
// Q10) Reverse a string   Hello -> olleH
// ------------------------------------------------------------
console.log("\n---------- Q10 ----------");

function reverseString(text) {
  return text.split("").reverse().join("");
}

console.log("Input  : Hello");
console.log("Output :", reverseString("Hello")); // olleH


// ------------------------------------------------------------
// Q11) Average marks of each student using array & object methods
//
// NOTE: The question's input is written as  [ student1: {...} ]
// which is not valid JavaScript (an array can't have keys).
// So it is written as an OBJECT { student1: {...}, ... }.
//
// NOTE 2: The sample output in the question shows average 44 for
// everyone, but the real average of 44,56,87,97,37 is 64.2.
// The code below calculates the correct value.
// ------------------------------------------------------------
console.log("\n---------- Q11 ----------");

const studentMarks = {
  student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
};

const averageResult = {};

// Object.keys -> ["student1", "student2", "student3"]
Object.keys(studentMarks).forEach((studentName) => {
  // Object.values -> [44, 56, 87, 97, 37]
  const marks = Object.values(studentMarks[studentName]);
  const total = marks.reduce((sum, mark) => sum + mark, 0);

  averageResult[studentName] = { average: total / marks.length };
});

console.log(averageResult);