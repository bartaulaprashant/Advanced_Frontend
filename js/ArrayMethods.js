//map()-  Transforms each element in an array into a new element, creating a new array of the same length.
// const numbers = [1, 2, 3, 4, 5];

// // Use Case: Double each number
// const doubledNumbers = numbers.map(num => num * 2);
// console.log('Doubled Numbers:', doubledNumbers); // Output: [2, 4, 6, 8, 10]
// console.log('Original Numbers (unchanged):', numbers); // Output: [1, 2, 3, 4, 5]

// const users = [
//     { id: 1, name: 'Alice', email: 'alice@example.com' },
//     { id: 2, name: 'Bob', email: 'bob@example.com' },
//     { id: 3, name: 'Charlie', email: 'charlie@example.com' }
// ];

// // Use Case: Get an array of just user names
// const userNames = users.map(user => user.name);
// console.log('User Names:', userNames); // Output: ["Alice", "Bob", "Charlie"]

// // Use Case: Render list items for a UI (conceptual)
// const listItems = users.map(user => `<li>${user.name} - ${user.email}</li>`);
// console.log('List Items (conceptual HTML):', listItems);

//filter()- Creates a new array containing only the elements for which the provided callback function returns true.
// const products = [
//     { id: 1, name: 'Laptop', price: 1200, category: 'Electronics' },
//     { id: 2, name: 'T-Shirt', price: 25, category: 'Apparel' },
//     { id: 3, name: 'Mouse', price: 30, category: 'Electronics' },
//     { id: 4, name: 'Jeans', price: 70, category: 'Apparel' },
//     { id: 5, name: 'Keyboard', price: 75, category: 'Electronics' }
// ];

// // Use Case: Get all products in the 'Electronics' category
// const electronicsProducts = products.filter(product => product.category === 'Electronics');
// console.log('Electronics Products:', electronicsProducts);

// // Use Case: Get products cheaper than $100
// const affordableProducts = products.filter(product => product.price < 100);
// console.log('Affordable Products:', affordableProducts);


//reduce()- Reduces an array to a single value by applying a callback function to each element, accumulating the result.
// const cartItems = [
//     { name: 'Laptop', price: 1200, quantity: 1 },
//     { name: 'Mouse', price: 30, quantity: 2 },
//     { name: 'Keyboard', price: 75, quantity: 1 }
// ];

// // Use Case: Calculate total price of items in a shopping cart
// const totalPrice = cartItems.reduce((acc, item) => {
//     return acc + (item.price * item.quantity);
// }, 0); // Initial value of accumulator is 0
// console.log('Total Price:', totalPrice); // Output: 1335 (1200*1 + 30*2 + 75*1)

// const words = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// // Use Case: Count occurrences of each word
// const wordCounts = words.reduce((acc, word) => {
//     acc[word] = (acc[word] || 0) + 1; // Increment count or initialize to 1
//     return acc;
// }, {}); // Initial value of accumulator is an empty object
// console.log('Word Counts:', wordCounts); // Output: { apple: 3, banana: 2, orange: 1 }

// const nestedArray = [[1, 2], [3, 4], [5]];

// // Use Case: Flatten an array of arrays
// const flatArray = nestedArray.reduce((acc, currentArray) => {
//     return acc.concat(currentArray);
// }, []); // Initial value is an empty array
// console.log('Flat Array:', flatArray); // Output: [1, 2, 3, 4, 5]

//find()- Returns the first element in an array that satisfies the provided testing function.
// const students = [
//     { id: 101, name: 'John Doe', grade: 'A' },
//     { id: 102, name: 'Jane Smith', grade: 'B' },
//     { id: 103, name: 'Peter Jones', grade: 'A' }
// ];

// // Use Case: Find a student by ID
// const studentById = students.find(student => student.id === 102);
// console.log('Student with ID 102:', studentById);
// const firstAGradeStudent = students.find(student => student.grade === 'A');
// console.log('First A-grade student:', firstAGradeStudent);


//some()- Tests whether at least one element in the array passes the test implemented by the provided function, returning true or false.
// const inventory = [
//     { name: 'Milk', inStock: true, quantity: 50 },
//     { name: 'Eggs', inStock: false, quantity: 0 },
//     { name: 'Bread', inStock: true, quantity: 20 }
// ];

// // Use Case: Check if any item is out of stock
// const anyOutOfStock = inventory.some(item => !item.inStock);
// console.log('Is any item out of stock?', anyOutOfStock); // Output: true

// // Use Case: Check if there's any item with quantity less than 10
// const lowStock = inventory.some(item => item.quantity < 10 && item.inStock);
// console.log('Are there any items with low stock?', lowStock); // Output: true (Eggs are 0, Bread is 20, Milk is 50 -> Eggs satisfies)

// const ages = [15, 22, 18, 30];

// // Use Case: Check if any person is a minor
// const anyMinor = ages.some(age => age < 18);
// console.log('Is any person a minor?', anyMinor); // Output: true



//every()- Tests whether all elements in the array pass the test implemented by the provided function, returning true or false.
// const grades = [85, 92, 78, 95, 88];

// // Use Case: Check if all students passed (assuming passing grade >= 70)
// const allPassed = grades.every(grade => grade >= 70);
// console.log('Did all students pass?', allPassed); // Output: true

// const usersData = [
//     { name: 'User A', email: 'a@example.com' },
//     { name: 'User B', email: 'b@example.com' },
//     { name: 'User C', email: null } // Missing email
// ];

// const allHaveEmail = usersData.every(user => user.email !== null && user.email !== undefined && user.email !== '');
// console.log('Do all users have an email?', allHaveEmail); // Output: false
