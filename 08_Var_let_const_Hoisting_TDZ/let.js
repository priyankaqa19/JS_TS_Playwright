
// LET - block scope
let a = 10; // Global scope
console.log(a); // 10
console.log("================================");

function printHello() {
    let a = 20 // Local scope
    console.log(a); // 20

    if (true) {
        let a = 30; // block scope
        console.log(a); // 30
    }
    console.log(a);  // 20
}

printHello();

console.log("================================");
console.log(a); // 10