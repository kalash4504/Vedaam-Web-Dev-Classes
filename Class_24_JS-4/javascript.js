
// ==========================================
// JS-4: JAVASCRIPT OBJECTS
// ==========================================


// 1. WHAT IS AN OBJECT?

// Object stores data in key-value pairs.

let user = {
    firstName: "Jasbir",
    lastName: "Singh",
    campus: "Sushant University",
    email: "abc@gmail.com",
    age: 29,
    mobile: 123456789,
    hobbies: ["Reading", "sports", "music"],
    isAdult: true
};

console.log("User Object:", user);


// 2. ACCESSING VALUES - DOT NOTATION

console.log(user.firstName);
console.log(user.lastName);
console.log(user.age);
console.log(user.hobbies[1]);


// 3. ACCESSING VALUES - BRACKET NOTATION

let keyName = "mobile";

console.log(user[keyName]);

// Access key containing spaces
let student = {
    "full name": "Jasbir Singh"
};

console.log(student["full name"]);


// 4. ITERATING OVER AN OBJECT

for (let key in user) {

    console.log("key:", key, "|| value:", user[key]);

}


// 5. ADDING NEW KEYS TO AN OBJECT

// Using dot notation
user.gender = "Male";

// Using bracket notation
let yos = "yearofstudy";

user[yos] = 1;

console.log(user);


// 6. UPDATING EXISTING KEYS

user.age = 30;

console.log("Updated Age:", user.age);


// 7. DELETING KEYS

delete user.campus;

console.log("After deleting campus:", user);


// 8. NESTED OBJECTS AND ARRAYS

let cap = {

    firstName: "Steve",
    lastName: "Rogers",
    isAvenger: false,

    address: {
        country: "US",
        state: "New York",
        city: "Manhatten"
    },

    enemies: ["Hydra", "Iron Man", "Thanos", "Ultron"],

    greet: function () {
        console.log("cap say's Hi");
    }

};


// 9. ACCESSING NESTED OBJECT

console.log(cap.address.city);
console.log(cap.address.country);
console.log(cap.address.state);


// 10. ACCESSING NESTED ARRAY

console.log(cap.enemies[0]);
console.log(cap.enemies[1]);
console.log(cap.enemies[2]);

// Access second-last element
console.log(cap.enemies[cap.enemies.length - 2]);


// 11. METHODS INSIDE OBJECTS

// A function stored as a property is called a method.

let person = {

    firstName: "Jasbir",
    lastName: "Singh",

    greet: function () {
        console.log("Hello, my name is Jasbir");
    }

};


// Calling the method
person.greet();


// 12. METHOD INSIDE CAP OBJECT

cap.greet();


// 13. ACCESSING FUNCTION WITHOUT CALLING IT

console.log(person.greet);

// Calling the function
person.greet();


// ==========================================
// END OF JS-4 OBJECTS
// ==========================================
