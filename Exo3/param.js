"use strict";
function add(a, b) {
    return a * b;
}
function parite(num) {
    if (num % 2 == 0) {
        return 'Pair';
    }
    else {
        return 'Impair';
    }
}
function greet(name) {
    return "Hi " + name;
}
console.log(add(9, 29));
console.log(parite(0));
console.log(greet("Yahya"));
