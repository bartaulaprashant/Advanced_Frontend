//bind() call() apply() These are methods available on all JavaScript functions via Function.prototype.They let you manually control what this refers to when a function is called.

//call()- Calls a function with a given this value and arguments passed individually. func.call(thisArg, arg1, arg2, ...)
// function greet(greeting, punctuation) {
//   console.log(greeting + ', ' + this.name + punctuation);
// }

// const person = { name: "Alice" };

// greet.call(person, "Hello", "!"); // in this case the first argument is the this value and the rest are the arguments of the function.


//apply()- Same as call(), but arguments are passed as an array.
// function greet(greeting, punctuation) {
//   console.log(greeting + ', ' + this.name + punctuation);
// }

// const person = { name: "Bob" };

// greet.apply(person, ["Hi", "."]);


//bind()- Returns a new function with this permanently bound to thisArg. in this case the newFunction returned using bind method has this permanently bound to the user object. no need to use call() or apply() everytime. 
// function greetings(greeting,punctuation ){
//     console.log(greeting + " " + this.name + "" + punctuation);
// }
// const user={
//     name:'prashant'
// }
// const newFunction=greetings.bind(user);
// newFunction("hello","!")


//example 1
// const person1 = {
//   fullName: function(city, country) {
//     return this.firstName + " " + this.lastName + " from " + city + ", " + country;
//   }
// };

// const person2 = {
//   firstName: "John",
//   lastName: "Doe"
// };

// // Borrowing fullName from person1 using call
// console.log(person1.fullName.call(person2, "Kathmandu", "Nepal"));


// example 2-  Using apply() with Built-in Functions (e.g. Math). When you want to pass an array of values to a function that doesn’t accept arrays:
// const numbers = [4, 7, 1, 9, 12];

// //Math.max expects individual arguments(math.max(1, 2, 3)), so apply is perfect for arrays.
// const max = Math.max.apply(null, numbers); // or Math.max(...numbers)
// console.log(max); // Output: 12


//. Event Handlers with Specific Contexts (bind)
function Counter() {
  this.count = 0;
  this.increment = function() {
    this.count++;
    console.log(this.count);
  }.bind(this);//Binds this to the current Counter instance permanently using .bind(this)
}

const counter = new Counter();

// Without .bind(this), the this inside increment would refer to the button element when called from addEventListener, not to the Counter object.
//This attaches the increment method to a button (with id="btn").
document.getElementById("btn").addEventListener("click", counter.increment);
