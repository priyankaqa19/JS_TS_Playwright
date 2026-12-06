// IIFE - Immediately Invoked Function Expression

(function() {
    console.log("Anonymous function is invoked immediately after its definition.");
})();

(function(){
    console.log("Anonymous function is invoked - Staging");
})();


(function(){
    console.log("Anonymous function is invoked - Setup Completed");
})();

(() => {
    console.log("Production");
})();


