//What is Execution Context?
//An Execution Context is an environment in which JavaScript code is evaluated and executed.

//Global Execution Context (GEC)
//When JavaScript starts running a script, it creates a Global Execution Context.

var name = "Rahul";

let age = 25;

function greet() {
    console.log("Hello");
}

console.log(name);//Rahul
console.log(age);//25
greet();//Hello

//Function Execution Context (FEC)
//Whenever a function is called, JavaScript creates a new Function Execution Context.

let a = 10;

function add() {
    let b = 20;

    let result = a + b;

    console.log(result);
}

add();

//2
var x = 10;

function first() {

    var y = 20;

    function second() {

        var z = 30;

        console.log(x + y + z);

    }

    second();

}

first();