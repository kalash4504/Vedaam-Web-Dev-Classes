
// ==========================================
// JS-3: TAKING INPUT, STRINGS & STRING METHODS
// ==========================================


// 1. TAKING INPUT - prompt()

let userInput = prompt("Enter your input");
console.log("User said:", userInput);


// 2. CONVERTING INPUT INTO NUMBER

let num = prompt("Enter a number");

// Wrong: String concatenation
console.log(num + 1);

// Correct: Convert string into number
let numAsNumber = Number(num);
console.log(numAsNumber + 1);


// 3. STRINGS - TWO WAYS TO WRITE

let str = "hello i am a string";
let str1 = 'hello i am a string';

console.log("str:", str);
console.log("str1:", str1);


// 4. STRING CONCATENATION

let myStr = 1 + " " + 2 + " " + 3;
console.log(myStr);

// Addition vs concatenation
console.log(1 + 2 + 3);       // 6
console.log(1 + 2 + "3");     // "33"
console.log("1" + 2 + 3);     // "123"


// 5. TEMPLATE LITERALS

let varName = "Jasbir";

let templateStr = `Hello My Name is: ${varName}`;
console.log(templateStr);

// Without template literals
let oldWay = "Hello My Name is: " + varName;
console.log(oldWay);


// 6. EXPRESSIONS INSIDE TEMPLATE LITERALS

let a = 10;
let b = 20;

console.log(`Sum: ${a + b}`);
console.log(`Even? ${a % 2 === 0}`);
console.log(`String: ${"hi".toUpperCase()}`);


// 7. MULTI-LINE STRINGS

let normal = "line 1\nline 2";

let template = `It is also a string
it should have something`;

console.log(normal);
console.log(template);


// 8. trim() - REMOVE EXTRA SPACES

let myString = "       Hello     ";

let trimmedStr = myString.trim();

console.log(trimmedStr);


// Cleaning user input

let query = " Find places near sushantLok";

let trimmedQuery = query.trim();

console.log("q:", trimmedQuery);


// 9. charAt(index) - GET CHARACTER

let myStr2 = "Hello";

let outputChar = myStr2.charAt(2);

console.log(outputChar);     // l

// Alternative
console.log(myStr2[2]);      // l


// 10. split() - STRING TO ARRAY

let wordsArr = "Find places near sushantLok".split(" ");

console.log(wordsArr);

// Different separators
console.log("1,2,3".split(","));
console.log("a-b-c".split("-"));
console.log("hello".split(""));
console.log("hi".split());


// 11. join() - ARRAY TO STRING

let words = ["Find", "places", "near", "sushantLok"];

let outcome = words.join("+");

console.log("outcome str:", outcome);


// 12. OTHER STRING METHODS

console.log("hello".toUpperCase());  // HELLO

console.log("HI".toLowerCase());     // hi


// 13. COMPLETE STRING CLEANING EXAMPLE

let searchQuery = " Find places near sushantLok";

console.log("Original:", searchQuery);

let cleanQuery = searchQuery.trim();

console.log("Trimmed:", cleanQuery);

let searchWords = cleanQuery.split(" ");

console.log("Array:", searchWords);

let finalQuery = searchWords.join("+");

console.log("Final String:", finalQuery);


// 14. COMBINING LOOPS + ARRAYS
// PATTERN PRINTING

let number = prompt("Enter Number");

// Convert input into number
number = Number(number);

// Fill the array
let arr = [];

for (let i = 1; i <= number; i++) {

    let str = "";

    for (let j = 1; j <= i; j++) {

        str = str + j + " ";

    }

    arr.push(str);

}


// Print the array

for (let i = 0; i < arr.length; i++) {

    console.log(arr[i]);

}
