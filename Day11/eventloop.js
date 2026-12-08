/************Event loop *************** */
//JavaScript uses the Event Loop to manage asynchronous tasks without blocking the main thread.


// syncronous javascript
console.log("Start");

console.log("Middle");

console.log("End");

//All three statements are synchronous. They execute one by one in the Call Stack.

//Asynchronous- setTimeout
console.log("Start");

setTimeout(() => {
    console.log("Inside Timeout");
}, 2000);

console.log("End");

//promise vs settimeout
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");


//Advance event loop
console.log("A");

setTimeout(() => {
    console.log("B");

    Promise.resolve().then(() => {
        console.log("C");
    });

}, 0);

Promise.resolve().then(() => {
    console.log("D");
});

console.log("E");