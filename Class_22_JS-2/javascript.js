
// ================================================
// JS-2: JAVASCRIPT COMPLETE PRACTICE CODE
// Topics: Variables, While Loop, Falsy Values,
// Arrays, Arithmetic and Functions
// ================================================


// 1. DECLARATION, INITIALIZATION AND ASSIGNMENT

console.log("===== VARIABLES =====");

let a;

console.log("a is", a);  // undefined

a = 10;

console.log("a is", a);  // 10

a = 20;

console.log("a is", a);  // 20


// 2. WHILE LOOP

console.log("===== WHILE LOOP =====");

let i = 0;

while (i < 3) {
    console.log(i);
    i++;
}


// WHILE LOOP WITH ANY VALUE

console.log("===== COUNTDOWN =====");

let newValue = 3;

while (newValue) {
    console.log(newValue);
    newValue--;
}


// 3. FALSY VALUES

console.log("===== FALSY VALUES =====");

console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));

console.log("===== TRUTHY VALUES =====");

console.log(Boolean("0"));
console.log(Boolean(" "));
console.log(Boolean(-1));
console.log(Boolean([]));
console.log(Boolean({}));


// FALSY VALUE WITH IF ELSE

console.log("===== IF ELSE =====");

let count = 0;

if (count) {
    console.log("Has items");
} else {
    console.log("Empty");
}


// CHECKING WHETHER A VALUE EXISTS

let x = 0;

if (x !== undefined) {
    console.log("Value exists");
}


// 4. ARRAYS

console.log("===== ARRAYS =====");

let arr = [10, 20, 30, 40, 50];

console.log("Complete Array:", arr);


// ACCESSING ARRAY ELEMENTS

console.log("First element:", arr[0]);
console.log("Second element:", arr[1]);
console.log("Third element:", arr[2]);
console.log("Fourth element:", arr[3]);
console.log("Fifth element:", arr[4]);

// OUT OF BOUNDS

console.log("Sixth element:", arr[5]);


// ARRAY LENGTH

console.log("Array length:", arr.length);


// ARRAY METHODS

console.log("===== ARRAY METHODS =====");

let numbers = [10, 20, 30];

console.log("Original:", numbers);


// PUSH - ADD AT END

numbers.push(40);

console.log("After push:", numbers);


// POP - REMOVE FROM END

numbers.pop();

console.log("After pop:", numbers);


// UNSHIFT - ADD AT BEGINNING

numbers.unshift(5);

console.log("After unshift:", numbers);


// SHIFT - REMOVE FROM BEGINNING

numbers.shift();

console.log("After shift:", numbers);


// 5. ARITHMETIC IN JAVASCRIPT

console.log("===== ARITHMETIC =====");

let num1 = 10;
let num2 = 3;

console.log("Addition:", num1 + num2);

console.log("Subtraction:", num1 - num2);

console.log("Multiplication:", num1 * num2);

console.log("Division:", num1 / num2);

console.log("Remainder:", num1 % num2);

console.log("Power:", num1 ** num2);


// DIVISION EXAMPLES

console.log("===== DIVISION EXAMPLES =====");

console.log(5 / 2);
console.log(4 / 2);
console.log(0 / 5);
console.log(5 / 0);


// 6. FUNCTIONS

console.log("===== FUNCTION DECLARATION =====");

function myFN() {
    console.log("I am a reusable block of code");
}


// FUNCTION INVOCATION

console.log("Before function");

myFN();

console.log("After function");


// 7. FUNCTIONS WITH PARAMETERS

console.log("===== FUNCTION WITH PARAMETERS =====");

function fnWithPara(var1, var2) {
    console.log("var1:", var1, "var2:", var2);
}

fnWithPara(10, 20);


// 8. FUNCTIONS WITH RETURN VALUES

console.log("===== FUNCTION WITH RETURN =====");

function fnWithReturnValue(myNum) {

    let isEven = myNum % 2 == 0;

    return isEven;
}

console.log("Before");

let rValue = fnWithReturnValue(5);

console.log("Result:", rValue);

console.log("After");


// 9. RETURN VS CONSOLE.LOG

console.log("===== RETURN VS CONSOLE.LOG =====");

function badIsEven(n) {

    console.log(n % 2 == 0);

}

let r1 = badIsEven(4);

console.log("r1:", r1);


function goodIsEven(n) {

    return n % 2 == 0;

}

let r2 = goodIsEven(4);

console.log("r2:", r2);


// 10. THREE FUNCTION SHAPES

console.log("===== FUNCTION TYPES =====");


// TYPE 1: NO PARAMETERS, NO RETURN

function greet() {

    console.log("Hi");

}

greet();


// TYPE 2: PARAMETERS, NO RETURN

function show(a, b) {

    console.log(a, b);

}

show(10, 20);


// TYPE 3: PARAMETERS WITH RETURN

function isEven(n) {

    return n % 2 == 0;

}

let result = isEven(10);

console.log("Is Even:", result);


// 11. ADDITION USING FUNCTION

console.log("===== ADDITION FUNCTION =====");

function calculateSum(a, b) {

    return a + b;

}

let sum = calculateSum(50, 30);

console.log("Final Sum:", sum);


// 12. FINAL PRACTICE

console.log("===== FINAL PRACTICE =====");

let marks = [80, 75, 90, 85, 95];

let j = 0;

while (j < marks.length) {

    console.log("Marks:", marks[j]);

    j++;

}

function calculateAverage(a, b, c) {

    return (a + b + c) / 3;

}

let average = calculateAverage(80, 90, 100);

console.log("Average:", average);


// ================================================
// END OF JS-2
// ================================================
