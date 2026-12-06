//TDZ - Temporal Dead Zone
// The TDZ is the time when a variable existis but you are not allowed to access it. 
// It is the time between the start of the block and the point where the variable is declared. 
// If you try to access a variable in the TDZ, you will get a ReferenceError.


{
    console.log(a); 
    let a = 'Priyanka';
}

// ReferenceError: Cannot access 'a' before initialization

//Enter block
// ---
//a is created
//a has NO value yet

// console.log(a); // Error: TDZ (let, const) , var = underfined



