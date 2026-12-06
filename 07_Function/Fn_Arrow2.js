function statusCode(status){
    if(status >= 200 && status <= 300){
        console.log("Success");
    }
}

//Function Expression
let statusCode1 = function (status){
    if(status >= 200 && status <= 300){
        console.log("Success");
    }
}

//Arrow Function
let statusCode2 = (status) => {
    if(status >= 200 && status <= 300){
        console.log("Success");
    }
}

console.log(statusCode(200));
console.log(statusCode1(200));  
console.log(statusCode2(200));  

