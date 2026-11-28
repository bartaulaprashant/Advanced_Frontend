
//Pure functions-  Given the same input arguments, a pure function will always produce the same output. It doesn't rely on any external state that might change. No Side Effects: A pure function does not cause any observable changes outside its local scope. It doesn't modify external variables, data structures, or perform I/O operations (like writing to a file, printing to the console, or making network requests) that alter the system's state. They are important for testability, maintainability, and predictability of code. They are easier to reason about, test, and debug because they don't depend on or modify external state.
// Pure function
// function add(a, b) {
//   return a + b;
// }

// // Impure function (modifies an external variable)
// let total = 0;
// function addToTotal(value) {
//   total += value; // Side effect: modifies 'total'
//   return total;
// }

// Pure Function
// function calculateRectangleArea(length, width) {
//   return length * width;
// }

// --- Demonstration ---

// Example 1: Same inputs, same output
// let area1 = calculateRectangleArea(5, 10); // Returns 50
// let area2 = calculateRectangleArea(5, 10); // Returns 50 (always the same)

// console.log(`Area 1: ${area1}`); // Output: Area 1: 50
// console.log(`Area 2: ${area2}`); // Output: Area 2: 50

// // Example 2: No side effects
// let globalCount = 0;

// function incrementAndGetArea(length, width) {
//   globalCount++; // This line introduces a side effect!
//   return length * width;
// }

// console.log(`Initial globalCount: ${globalCount}`); // Output: Initial globalCount: 0

// let area3 = incrementAndGetArea(5, 10);
// console.log(`Area 3: ${area3}`); // Output: Area 3: 50
// console.log(`globalCount after calling incrementAndGetArea: ${globalCount}`); // Output: globalCount after calling incrementAndGetArea: 1

// let area4 = incrementAndGetArea(5, 10);
// console.log(`Area 4: ${area4}`); // Output: Area 4: 50
// console.log(`globalCount after calling incrementAndGetArea again: ${globalCount}`); // Output: globalCount after calling incrementAndGetArea again: 2

// // The `incrementAndGetArea` function is NOT pure because it modifies `globalCount`.
// // Its behavior (specifically the value of `globalCount`) depends on how many times it has been called,
// // not just its inputs.






//Immutability- Immutability means that once a data structure or object is created, it cannot be changed. Any operation that seems to modify it actually creates a new copy with the desired changes, leaving the original untouched.
// Mutable array
// const originalArray = [1, 2, 3];
// originalArray.push(4); // Modifies the original array
// console.log(originalArray); // [1, 2, 3, 4]

// // Immutable approach (creating a new array)
// const anotherOriginalArray = [1, 2, 3];
// const newArray = [...anotherOriginalArray, 4]; // Creates a new array
// console.log(anotherOriginalArray); // [1, 2, 3] (original unchanged)
// console.log(newArray);            // [1, 2, 3, 4]

// --- Mutable Approach (Common but problematic) ---
// let tasksMutable = [
//   { id: 1, name: 'Buy groceries', completed: false },
//   { id: 2, name: 'Do laundry', completed: false }
// ];

// console.log("Original mutable tasks:", JSON.parse(JSON.stringify(tasksMutable))); // Deep copy for comparison

// // Mark task 1 as completed (modifying the original array and object)
// function completeTaskMutable(tasks, taskId) {
//   const taskIndex = tasks.findIndex(task => task.id === taskId);
//   if (taskIndex !== -1) {
//     tasks[taskIndex].completed = true; // DIRECT MUTATION of an object within the array
//     // If you also did tasks.splice(taskIndex, 1, newTaskObject), it's still mutation of the array
//   }
//   return tasks; // Often returns the mutated original for convenience
// }

// const updatedTasksMutable = completeTaskMutable(tasksMutable, 1);

// console.log("Mutated tasks:", JSON.parse(JSON.stringify(updatedTasksMutable)));
// console.log("Original tasks (after mutation):", JSON.parse(JSON.stringify(tasksMutable)));
// // Notice: Both logs show the task as completed, because `tasksMutable` itself was changed.


// // --- Immutable Approach (Functional way) ---
// console.log("\n--- Immutable Approach ---");

// const tasksImmutable = [
//   { id: 1, name: 'Buy groceries', completed: false },
//   { id: 2, name: 'Do laundry', completed: false }
// ];

// console.log("Original immutable tasks:", JSON.parse(JSON.stringify(tasksImmutable))); // Deep copy for comparison

// // Mark task 1 as completed (creating new copies)
// function completeTaskImmutable(tasks, taskId) {
//   return tasks.map(task =>
//     task.id === taskId
//       ? { ...task, completed: true } // Create a NEW task object with `completed` set to true
//       : task // Return the original task object if it's not the one to be updated
//   ); // `.map()` returns a NEW array
// }

// const updatedTasksImmutable = completeTaskImmutable(tasksImmutable, 1);

// console.log("Updated immutable tasks:", JSON.parse(JSON.stringify(updatedTasksImmutable)));
// console.log("Original tasks (after immutable update):", JSON.parse(JSON.stringify(tasksImmutable)));
// // Notice: `tasksImmutable` remains unchanged. `updatedTasksImmutable` is a brand new array.

// // Adding a new task (immutably)
// function addTaskImmutable(tasks, newTask) {
//     return [...tasks, newTask]; // Create a NEW array with the new task appended
// }

// const tasksWithNewTask = addTaskImmutable(updatedTasksImmutable, { id: 3, name: 'Go for a run', completed: false });
// console.log("Tasks with new task (immutable):", tasksWithNewTask);
// console.log("Updated immutable tasks (original unchanged):", updatedTasksImmutable);





//No side effects- This principle is closely tied to pure functions, but it's worth emphasizing as a standalone concept. A side effect is any observable change to the system's state that occurs outside the local scope of a function.
// Function with a side effect (console.log)
// function greet(name) {
//   console.log(`Hello, ${name}!`); // Side effect: logging to console
// }

// // Function without a side effect (returns a value)
// function createGreeting(name) { 
//   return `Hello, ${name}!`;
// }


// --- Function with Side Effect (Logging directly) ---
// let userActivityLog = []; // External state

// function logUserAction(userId, action) {
//   const timestamp = new Date().toISOString();
//   const logEntry = `${timestamp} - User ${userId}: ${action}`;
//   console.log(logEntry); // Side effect: Printing to console
//   userActivityLog.push(logEntry); // Side effect: Modifying external array
// }

// console.log("Before logging, userActivityLog:", userActivityLog);

// logUserAction(101, "logged in");
// logUserAction(102, "viewed profile");

// console.log("After logging, userActivityLog:", userActivityLog);
// // Notice: `logUserAction` directly changed `userActivityLog` and printed to the console.


// // --- Function without Side Effect (Purely preparing data) ---
// console.log("\n--- No Side Effect Example ---");

// // A pure function to format a log message
// function formatLogMessage(userId, action, timestamp) {
//   return `${timestamp} - User ${userId}: ${action}`;
// }

// // A separate, isolated function to perform the side effect (I/O)
// function performLogging(message) {
//   console.log(message);
// }

// // A separate, isolated function to perform the side effect (state update)
// let pureUserActivityLog = []; // External state (but handled by an impure function)
// function addLogEntryToStore(entry) {
//   pureUserActivityLog.push(entry); // Side effect: Modifying external array
// }


// console.log("Before pure operation, pureUserActivityLog:", pureUserActivityLog);

// // Step 1: Pure data preparation
// const loginTimestamp = new Date().toISOString();
// const loginMessage = formatLogMessage(103, "logged in", loginTimestamp);

// // Step 2: Perform side effects explicitly
// performLogging(loginMessage); // Side effect (printing)
// addLogEntryToStore(loginMessage); // Side effect (modifying external array)

// // Step 3: Pure data preparation
// const viewProfileTimestamp = new Date().toISOString();
// const viewProfileMessage = formatLogMessage(104, "viewed profile", viewProfileTimestamp);

// // Step 4: Perform side effects explicitly
// performLogging(viewProfileMessage); // Side effect (printing)
// addLogEntryToStore(viewProfileMessage); // Side effect (modifying external array)


// console.log("After pure operation and explicit side effects, pureUserActivityLog:", pureUserActivityLog);

