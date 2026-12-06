
// VARIABLE - function scope 
var a = 10;
console.log(a); // 10

function printHello() {
    var a = 20
    console.log(a); // 20

    if (true) {
        var a = 30;
        console.log(a); // 30
    }
    console.log(a);  // 30
    // Ideally it should be 20 but it is 30 because var value if changed , 
    // it will be changed everywhere in the function scope
}

printHello();
console.log(a); // 10