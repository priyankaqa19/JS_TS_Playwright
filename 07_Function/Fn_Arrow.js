function greet(name) {
    return `Hello, ${name}!`;
}

//Function Expression
let greet1 = function (name) {
    return `Hello, ${name}!`;
}

let greet2 = (name) => `Hello, ${name}!`;

let message = greet("Alice");
console.log(message);

console.log(greet1("Bob"));

console.log(greet2("Charlie"));