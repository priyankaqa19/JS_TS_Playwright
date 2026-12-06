function add(a, b, c){
    return a + b + c;
}

let num = [5, 10, 15];
console.log(add(...num));

let num1 = [5, 10, 15, 20, 25];
console.log(add(...num1)); 
// This will NOT throw an error because add expects 3 arguments.
// spread operator will only take the first 3 elements of the array and ignore the rest.
// ...num1 is a spread operator that takes the elements of the array and passes them as individual arguments to the function.


//Ex2:
function hasError(...args){
    return args.some(a => a > 400);
}

let statusCodes = [200, 201, 404, 500];
let statusCodes1 = [200, 201, 300];

console.log(hasError(...statusCodes)); // true
console.log(hasError(...statusCodes1)); // false

