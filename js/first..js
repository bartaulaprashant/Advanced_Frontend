// CLOSURES - A closure is when a function "remembers" variables from its outer scope, even after the outer function has finished executing.A function is defined inside another function, and it remembers the variables from the outer function’s scope even after the outer function has finished execution.

// example 1- in this example we define an outer function that returns an inner function. then we call the outer function and store the return in count variable. Now we can call the inner function as many times as we want. and we can still access the counter variable defined in outer function eeven after the outer function has finished executing and returned inner function

// function outer() {
//   let counter = 0;
//   return function inner() {
//     counter++;
//     console.log(counter);
//   };
// }

// const count = outer(); // outer() is executed once
// count(); // 1
// count(); // 2
// count(); // 3


// example 2(closures for data privacy)- here the secret becomes a secret variable because it is defined inside the createSecret function and it is not accessible from outside the function directly. We have to use the return object to access the function that accesses the secret variable. 
// function createSecret() {
//   let secret = "JavaScript is awesome";

//   return {
//     getSecret: function () {
//       return secret;
//     },
//     setSecret: function (newSecret) {
//       secret = newSecret;
//     }
//   };
// }


// // here the returned object is stored 
// const vault = createSecret();

// console.log(vault.getSecret()); // JavaScript is awesome
// vault.setSecret("Closures are cool!");
// console.log(vault.getSecret()); // Closures are cool!



// example 3- Create a function that returns another function to multiply any number by a given factor.
// function multiple(factor){
//     return function multiply(val){
//         return val*factor;
//     };
// }

// const multiply=multiple(5);
// console.log(multiply(10));



//exaple 4- Write a function once(fn) that ensures fn can only be called once, even if we try to call it multiple times. here the once takes function as a parameter. 
// function once(fn){
//     let count=0;

//     return function inner(){
//         count>1?console.log('i have been printed already'):fn();
//         count++;
//     }
// }

// const callFunction=once(()=>console.log('i want to be printed'));
// callFunction();//print 
// callFunction();//print
// callFunction();//already printed




// example 5- Create a startTimer() function that starts counting seconds, and returns a function to check how many seconds have passed.
// function startTimer(){
//     let seconds=0;
//     setInterval(() => {
//         seconds++;
//     }, 1000);


//     return function checkSeconds(){
//        return console.log(seconds);

//     }
// }
// const checkSeconds=startTimer();
// setTimeout(() => {
//     checkSeconds();
// }, 5000);

// example 6- Build a secure bank account that allows only controlled deposit/withdraw through closures.
function createAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited: $${amount}. New balance: $${balance}`);
    },
    withdraw(amount) {
      if (amount <= balance) {
        balance -= amount;
        console.log(`Withdrew: $${amount}. New balance: $${balance}`);
      } else {
        console.log("Insufficient funds");
      }
    },
    checkBalance() {
      console.log(`Current balance: $${balance}`);
    }
  };
}

const account = createAccount(100);
account.deposit(50);     // $150
account.withdraw(30);    // $120
account.checkBalance();  // $120
