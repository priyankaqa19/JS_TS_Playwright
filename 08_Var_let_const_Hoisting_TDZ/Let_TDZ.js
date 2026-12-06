var a = 'Priyanka';
// 10,000 lines of code

if (true) {
  console.log(a); // Output: Priyanka
  var a = 'temporary';
  console.log(a); // Output: temporary
}

//TDZ - Temporal Dead Zone
// The TDZ is the time when a variable existis but you are not allowed to access it. 
// It is the time between the start of the block and the point where the variable is declared. 
// If you try to access a variable in the TDZ, you will get a ReferenceError.


{
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
    let b = 'Priyanka';
    console.log(b); // Output: Priyanka
}