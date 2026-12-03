//Asynchronous JavaScript allows JavaScript to perform 
// time-consuming tasks without blocking the execution of other code.
//For example: API requests, timers, file loading, and database operations.

//Synchronous: Executes code line by line. Each task waits for the previous task to finish.

//imp concept of async js
/* 
callback
setTimeout()
Promise
async/await
Fetch Api
event loop
*/

console.log("Start");

setTimeout(() => {
  console.log("Processing");
}, 2000);

console.log("End");

// A promise represent a value that may be available now later or never.
const myPromise = new Promise((resolve, reject) => {
  resolve("Data received successfully");
});

myPromise.then((result) => {
  console.log(result);
});

//Async Await example
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("User data loaded");
    }, 2000);
  });
}

async function showData() {
  const result = await getData();
  console.log(result);
}

showData();