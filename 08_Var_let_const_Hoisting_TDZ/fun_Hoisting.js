function getUserStatus() {
    // var status_code is hoisted to the top of the function scope, 
    // but its value is not assigned until the line where it is declared. 
    // Therefore, when we try to log its value before the declaration, it will be undefined.

    console.log(status_code); // Output: undefined
    var status_code = "200";
    console.log(status_code); // Output: 200
  }


  getUserStatus();