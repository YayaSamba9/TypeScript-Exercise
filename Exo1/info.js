"use strict";
var infoPerso;
(function (infoPerso) {
    infoPerso["firstName"] = "Yahya";
    infoPerso["lastName"] = "Samba";
    infoPerso[infoPerso["age"] = 27] = "age";
})(infoPerso || (infoPerso = {}));
console.log("Hello my name is " + infoPerso.firstName + ' ' + infoPerso.lastName + " I'm " + infoPerso.age + "years old");
