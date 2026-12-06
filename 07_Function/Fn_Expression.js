function greet(name) {
    return `Hello, ${name}!`;
}

// Function Expression: Function without name
let greet1 = function (name) {
    return `Hello, ${name}!`;
}

let message = greet("Alice");
console.log(message);

console.log(greet1("Bob"));
