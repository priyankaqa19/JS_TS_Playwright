//IIFS - Immediately Invoked Function Expressions
// They dont need to be called, they are called automatically when the interpreter reaches them.

(function() {
    console.log("I am an IIFE. I am annonymous function");
})();


(function(){
    console.log("I get called automatically when the interpreter reaches them");
})();

(()=>{
    console.log("IIFEs can also be written using arrow functions");
})();

function add1(a, b, c) {
    return a + b + c;
}

let num1 = [1, 2, 3, 4, 5];
console.log(add1(...num1)); // using spread operator to pass array elements as arguments

function add2(...args) {
    return args.some(c => c >= 4);
}

let num2 = [1, 2, 3, 4, 5];
console.log(add2(...num2)); // using spread operator to pass array elements as arguments