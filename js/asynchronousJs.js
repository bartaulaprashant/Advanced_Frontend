//asynchronoius(run after the main thread is done), setTimeout, setInterval, Promises, async/await

//callback functions are used to pass a function as an argument to another function that is executed later after some operation is completed. in this case the second parameter acts as the callback function. 
// btn.addeventListenet('event', ()=>{
//     //some code
// })

//other ways to write callback functions
//1-these type of function are called anonymous functions because they don't have a name
// setTimeout(function (){
// }, timeout);
//2 
// setTimeout(() => {
// }, timeout);\

//3-here the anonymous function is passed as an argument to the forEach, which is like using a function as a argument to another function. so we call thiis a callback as well.we can also name the function and pass it as an argument to the forEach method.as, follows:-
// function double(number) {}
// const numbers = [1, 2, 3];
// numbers.forEach(function(number){
//   console.log(number * 2);
// });

//4 - using arrow function.
// const data = [10, 20, 30];
// const mappedData = data.map((value, index) => value * index);
// console.log(mappedData); // Output: [0, 20, 60]


//callback hell is a situation where we have multiple nested callbacks, which makes the code hard to read and maintain.
//example1 of callback hell- nesting multiple setTimeout functions to print messages at different intervals.
// setTimeout(() => {
//     console.log('print something after 1 second');
//     setTimeout(() => {
//         console.log('print something after 2 seconds');
//         setTimeout(() => {
//             console.log('print something after 3 seconds');
//             setTimeout(() => {
//                 console.log('print something after 4 seconds');
//             }, 1000);
//         }, 1000);
//     }, 1000);
// }, 1000);

//example 2- nesting multiple function calls to perform different operrations.
// doSomething(function(result1) {
//   doSomethingElse(result1, function(result2) {
//     doAnotherThing(result2, function(result3) {
//       doLastThing(result3, function(finalResult) {
//         console.log("All done!", finalResult);
//       }, function(error) {
//         // Handle error for doLastThing
//       });
//     }, function(error) {
//       // Handle error for doAnotherThing
//     });
//   }, function(error) {
//     // Handle error for doSomethingElse
//   });
// }, function(error) {
//   // Handle error for doSomething
// });

//how to tackle callback hell?
//using promises
// doSomething()
//   .then(result1 => doSomethingElse(result1))
//   .then(result2 => doAnotherThing(result2))
//   .then(result3 => doLastThing(result3))
//   .then(finalResult => {
//     console.log("All done!", finalResult);
//   })
//   .catch(error => {
//     console.error("An error occurred:", error);
//   });

  //using async/await
//   async function performAllTasks() {
//   try {
//     const result1 = await doSomething();
//     const result2 = await doSomethingElse(result1);
//     const result3 = await doAnotherThing(result2);
//     const finalResult = await doLastThing(result3);
//     console.log("All done!", finalResult);
//   } catch (error) {
//     console.error("An error occurred:", error);
//   }
// }

// performAllTasks();

//PROMISES
//Promises are used to handle asynchronous operations in JavaScript. they represent a value that may not be available yet, but will be resolved in the future. they can be in one of three states: pending, fulfilled, or rejected.
//When you request something that takes time (like fetching data from a server, reading a file, or waiting for a timer), you don't get the result immediately. Instead, you get a "promise" that the result will be available at some point in the future. This promise object acts as a placeholder for that eventual value.You can then attach "handlers" to this promise to define what should happen when the operation eventually succeeds or fails.

//Creating a promise
// A promise is created using the Promise constructor, which takes a function as an argument. This function receives two parameters: resolve and reject. You call resolve when the operation is successful, and reject when it fails.
// const myPromise=new Promise((res, rej)=>{
//      // Perform an asynchronous operation here
//   // For example, a setTimeout to simulate an API call
//     const rand=Math.floor(Math.random() * 10);
//     if(rand===2){
//         res();//success condition
//     }else{
//         rej();//fail condition
//     }
// })

// //use .then and .catch handlers  to handle the promise state. 
// myPromise.then(()=>{
//     console.log('Promise resolved successfully');
// }).catch(()=>{
//     console.error("something went wrong")
// }).finally(()=>{
    //     console.log('Promise settled (either resolved or rejected)');})


//Promise chaining - One of the greatest benefits of promises is their ability to be chained. Each .then() (and .catch()) method returns a new promise. This allows you to sequence asynchronous operations, where the result of one operation becomes the input for the next. This completely eliminates callback hell.
// function fetchData(url) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(`Fetched data from ${url}`);
//       resolve(`Data from ${url}`);
//     }, 1000);
//   });
// }

// fetchData("api/users")
//   .then((userData) => {
//     console.log("Processing user data:", userData);
//     return fetchData("api/posts"); // Return a new promise for the next step
//   })
//   .then((postData) => {
//     console.log("Processing post data:", postData);
//     return "All data processed!"; // Can also return a non-promise value, which will be wrapped in a resolved promise
//   })
//   .then((message) => {
//     console.log(message); // "All data processed!"
//   })
//   .catch((error) => {
//     console.error("An error occurred in the chain:", error);
//   });


//Promise.all()- Takes an array (or any iterable) of promises.Returns a single promise that resolves when ALL of the input promises have resolved. The fulfillment value is an array of the results in the same order as the input promises.
// const p1 = Promise.resolve(3);
// const p2 = new Promise((resolve) => setTimeout(() => resolve("foo"), 100));
// const p3 = 42; // Non-promise values are treated as resolved promises

// Promise.all([p1, p2, p3])
//   .then((values) => {
//     console.log(values); // [3, "foo", 42]
//   })
//   .catch((error) => console.error(error));


//Async await
// function walkDog(){
//   return new Promise((res, rej)=>{
//     const walkedDog=true;
//     setTimeout(() => {
//       if(walkedDog){
//         res("Dog walked successfully");
//       }else{
//         rej("Failed to walk the dog");
//       }
//     }, 2000);
//   })
// }

// function takeTrashOut(){
//   return new Promise((res, rej)=>{
//     const trashTakenOut=true;
//     setTimeout(() => {
//       if(trashTakenOut){
//         res("Trash taken out successfully");
//       }else{
//         rej("Failed to take out the trash");
//       }
//     }, 2000);
//   })
// }

// async function doChores(){
//   const walkDogResult=await walkDog();
//   console.log(walkDogResult);
//   const takeTrashResult=await takeTrashOut();
//   console.log(takeTrashResult);
// }
// doChores();



//another example of async await
// async function countToMillion(){
//   for(let i=0;i<1000000000;i++){
//     //
//   }
// }
// //fetch
// async function fetchData(){
//   console.log('before counting')
//   const data=await countToMillion();
//   console.log('after  counting')
// }
// fetchData();