//es6+ features

// 1. Arrow Functions
//2. Template Literals
// 3. let, const 


//4. Destructuring Assignment- Destructuring allows you to "unpack" values from arrays or properties from objects into distinct variables.
// Array Destructuring
// const colors = ['red', 'green', 'blue'];
// const [firstColor, secondColor] = colors;
// console.log(firstColor);  // Output: red
// console.log(secondColor); // Output: green

// //with spread operator
// const [anotherFirst, ...restColors]=colors
// console.log(anotherFirst); // Output: red
// console.log(restColors);  // Output: ['green', 'blue']

// Swapping variables
// let a = 1, b = 2;
// [a, b] = [b, a];
// console.log(`a: ${a}, b: ${b}`); // Output: a: 2, b: 1

// // Object Destructuring
// const user = {
//     firstName: 'Jane',
//     lastName: 'Doe',
//     age: 28,
//     city: 'New York'
// };
// const { firstName, age } = user;
// console.log(firstName); // Output: Jane
// console.log(age);       // Output: 28

// // With alias and default value
// const { lastName: surname, country = 'USA' } = user;
// console.log(surname);  // Output: Doe
// console.log(country);  // Output: USA (default used as 'country' is not in user)

// // Destructuring in function parameters
// function greetUser({ firstName, city }) {
//     console.log(`Hello, ${firstName} from ${city}!`);
// }
// greetUser(user); // Output: Hello, Jane from New York!



//5. spread and rest operators- These two powerful operators use the same ... syntax but serve different purposes based on their context.
/*Spread Operator (...): Expands an iterable (like an array or string) into individual elements, or properties of an object into a new object.
Use Cases: Copying arrays/objects, combining arrays/objects, passing array elements as function arguments.
Rest Parameters (...): Collects an indefinite number of arguments into an array.
Use Cases: Creating functions that can accept a variable number of arguments. */

// Spread Operator (Arrays)
// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const combinedArr = [...arr1, ...arr2]; // Combine arrays
// console.log(combinedArr); // Output: [1, 2, 3, 4, 5, 6]

// const copiedArr = [...arr1]; // Shallow copy an array
// copiedArr.push(7);
// console.log(arr1);      // Output: [1, 2, 3] (original unchanged)
// console.log(copiedArr); // Output: [1, 2, 3, 7]

// // Spread Operator (Objects - ES2018+)
// const obj1 = { a: 1, b: 2 };
// const obj2 = { c: 3, d: 4 };
// const combinedObj = { ...obj1, ...obj2 }; // Combine objects
// console.log(combinedObj); // Output: { a: 1, b: 2, c: 3, d: 4 }

// const userProfile = { name: 'Chris', age: 40, city: 'London' };
// const updatedProfile = { ...userProfile, city: 'Paris', occupation: 'Engineer' }; // Update and add properties
// console.log(updatedProfile);


// Rest Parameters
// function sumAll(...numbers) { // 'numbers' becomes an array of all arguments
//     //total is the accumulator here.
//     return numbers.reduce((total, num) => total + num, 0);
// }
// console.log(sumAll(1, 2, 3, 4));    // Output: 10
// console.log(sumAll(10, 20, 30, 40, 50)); // Output: 150

// function displayInfo(greeting, ...names) { // 'greeting' is first arg, 'names' collects the rest
//     console.log(`${greeting} ${names.join(' & ')}`);
// }
// displayInfo('Hello', 'Alice', 'Bob', 'Charlie'); // Output: Hello Alice & Bob & Charlie



//6. Default Parameters- Default parameters allow you to set default values for function parameters, which are used if no value or undefined is passed.
// function greet(name = 'Guest', greeting = 'Hello') {
//     console.log(`${greeting}, ${name}!`);
// }
// greet(); // Output: Hello, Guest!
// greet('Alice'); // Output: Hello, Alice!
// greet('Bob', 'Hi'); // Output: Hi, Bob!

//7. classes
//8. modules - import and export
//9. Promises and async/await
//10. Optional Chaining (?.) - Allows you to safely access deeply nested properties without having to check each level for existence.Could be used for null or undefined values and fast access to properties without throwing an error if a property is missing.
// const user = {
//     profile: {
//         name: 'John',
//         age: 30,
//         address: {           
//             street: '123 Main St',
//             city: 'New York',
//             state: 'NY'
//         }
//     }
// };        
// console.log(user.profile?.address?.city); // Output: New York