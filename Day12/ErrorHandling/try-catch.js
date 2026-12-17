try{
    let result =10/0;
    console.log(username);
    console.log("this will not execute");

} catch (error){
    console.log("something went wrong");
    console.log(error.message);
}
//finally block 
try{
    console.log("try block executed");
      let result = 10 / 2;

} catch (error) {
  console.log("Error:", error.message);

} finally {
  console.log("Finally block executed");
}

// throw keyword
let age = 20;

try {
  if (age < 18) {
    throw new Error("You are not eligible.");
  }

  console.log("You are eligible.");

} catch (error) {
  console.log(error.message);
}

// custom error handling
function withdrawMoney(balance, amount){
    if(amount <= 0){
        throw new error ("Amount must be greter than zero");

    }
    if (amount > balance){
        throw new Error("insufficient balance");

    }
    return balance - amount;
}
try {
    let remaining = withdrawMoney (5000, 7000);
    console.log(remaining);
} catch (error){
    console.log("transaction failed", error.message);
}

//error handling with promises
fetch("https://invalid-url.example")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log("API Error:", error.message);
  });

  //Error Handling with async/await
  async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const data = await response.json();

    console.log(data);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

getUsers();

//farmwork project example
async function bookEquipment(equipmentId) {
  try {
    const response = await fetch("/api/book-equipment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ equipmentId })
    });

    if (!response.ok) {
      throw new Error("Equipment booking failed");
    }

    const result = await response.json();

    console.log("Booking Successful", result);

  } catch (error) {
    console.log(error.message);

  } finally {
    console.log("Booking process completed");
  }
}