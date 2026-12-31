"use strict";
let myName = 'Yahya Samba';
let myAge = 27;
let isStudent = false;
function displayInfo() {
    if (isStudent) {
        console.log("My Name is " + myName + " I'm " + myAge + " years old" + " and I'm student");
    }
    else {
        console.log("My Name is " + myName + " I'm " + myAge + " years old");
    }
}
displayInfo();
