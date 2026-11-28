// In JavaScript, this is a special keyword that refers to the context in which a function is called.The value of this depends on how the function is called, not where it’s defined.

// Global context
// console.log(this); // In browser: `window`, in Node.js: `global`

//In regular function call- in this case since we are running this on nodejs environment this refers to the global object. if we ran this in browser then we would get the window object. on non strict mode and undefined on strict mode.
// function show() {
//   console.log(this);
// }

// show(); // In browser: window (non-strict mode), undefined (strict mode)

//In object method- returns the object itself along with its methods
// const obj = {
//   name: "SkillMatch",
//   greet: function () {
//     console.log(this);
//   }
// };

// obj.greet(); // SkillMatch

//In arrow functions - this returns undefined because arrow functions do not have their own this. they use the this value from the parent(lexical) scope.Explained later
// const obj = {
//   name: "SkillMatch",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// obj.greet(); // undefined



// //In constructor functions- returns the object instance created.
// function Person(name) {
//   //here if we print the this object right here we would just get an expty object instance. \In js when we call a function with new keyword, itdoes 4 things
//   /*1. Creates a new empty object → {}
// 2. Sets the new object's [[Prototype]] to Person.prototype
// 3. Binds `this` to the new object
// 4. Returns the object from the function */
// //So at the start of the constructor, this is already a new empty object (Person {}), even before name is added

//   console.log(this);
//   this.name = name;

//   //here were have defined Person as a constructor function so we cant directly define function here and expect to access it through object, we need to bind the function to the this method. It lives in the function scope of Person and not as a method of the constructed object.In other words, it’s private to the Person function — not part of user.
//   this.greet = function () {
//     console.log("i am greet of Person class");
//   };

//   console.log(this)
// }

// const user = new Person("Alice");
// // console.log(user.name); // Alice
// // console.log(user.greet());



//In event listener 
// document.querySelector("button").addEventListener("click", function () {
//   console.log(this); // the button element
// });

//In arrow function insde event listener 
// document.querySelector("button").addEventListener("click", () => {
//   console.log(this); // lexical `this` — usually `window`, here the arrow function uses the this from lexical scope in other words the window object.
// });



