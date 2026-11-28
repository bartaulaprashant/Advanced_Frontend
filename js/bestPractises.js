// 1. write pure functions to handle the logic. A pure function always returns the same output for same input & has no side effects.Leads to predictable, testable code.

/* 2. Object.freeze()- Object.freeze() is a static method in JavaScript that makes an object immutable. Once an object is frozen, you cannot:
Add new properties to it.
Remove existing properties from it.
Change the value of existing data properties (e.g., a number, string, boolean).
Change the enumerability, configurability, or writability of existing properties.
Reassign the object's prototype.*/
// const API_CONFIG = Object.freeze({
//     baseURL: 'https://api.example.com',
//     timeout: 5000,
//     version: 'v1'
// });

// // Attempts to modify will fail (silently in non-strict mode, throw TypeError in strict mode)
// API_CONFIG.baseURL = 'http://localhost:3000'; // No effect
// API_CONFIG.newProp = 'value'; // No effect
// delete API_CONFIG.version; // No effect

// const myObject = {
//     name: 'Alice',
//     age: 30,
//     address: {
//         street: '123 Main St',
//         city: 'Anytown'
//     }
// };

// Object.freeze(myObject);

// // Now, attempts to modify myObject will not work:

// myObject.name = 'Bob'; // No effect
// console.log(myObject.name); // Output: 'Alice'

// 3. Avoid mutating objects or inputs - "Mutating inputs" in programming means that a function or a piece of code modifies the data structure or value that was passed into it as an argument. Instead of returning a new, modified version of the input, the original input itself is changed
// Mutating example
// function addToArray(arr, item) {
//     arr.push(item); // Directly modifies the 'arr' array
// }

// let numbers = [1, 2, 3];
// addToArray(numbers, 4);
// console.log(numbers); // Output: [1, 2, 3, 4] - the original array was changed!

// // Non-mutating (pure function) example
// function createNewArrayWithItem(arr, item) {
//     return [...arr, item]; // Creates a new array, doesn't touch the original
// }

// let originalNumbers = [1, 2, 3];
// let newNumbers = createNewArrayWithItem(originalNumbers, 4);
// console.log(originalNumbers); // Output: [1, 2, 3] - original untouched!
// console.log(newNumbers);    // Output: [1, 2, 3, 4] - new array with the item

//why its important to avoid mutating inputs?
// 1. Predictability: When a function mutates its input, it's harder to predict the state of your data. If multiple parts of your code receive the same object as input, and one mutates it, it can lead to unexpected behavior and hard-to-trace bugs in other parts of the code. This is known as "aliasing" or "shared mutable state
// 2. Modularity: If a function is pure, it can be easily reused in different parts of the application.
// 3. Reusability: Once a function is pure, it can be reused in different parts of the application without worrying about side effects.
// 4. Testability: Pure functions are easier to test because they have no side effects.
// 5. Concurrency Issues: In multi-threaded or asynchronous environments, mutating shared data can lead to race conditions and other concurrency bugs. If two different threads try to modify the same object at the same time, the final state can be unpredictable. Immutability inherently avoids these issues




// 4. Async Programming using Promises and async/await - Prevents UI blocking and callback hell.



// 5. memory management and garbage collection- A memory leak occurs when your application unintentionally holds onto references to objects that are no longer needed. This prevents the garbage collector from reclaiming that memory, leading to increased memory consumption over time, which can eventually slow down your application or even cause it to crash.

// I. clear intervals and timeouts- When you set an interval or timeout, the JavaScript engine keeps a reference to the callback function you provided. If that callback function closes over (references) variables or objects from its surrounding scope, those variables/objects will not be garbage collected as long as the interval/timeout is active, even if the rest of your application no longer needs them.

// let myObject = {
//   data: "Some important data",
//   method: function() {
//     console.log(this.data);
//   }
// };

// function startLeakyInterval() {
//   setInterval(() => {
//     // This anonymous function closes over 'myObject'
//     // Even if 'myObject' is logically no longer needed elsewhere,
//     // this interval keeps a reference to it.
//     myObject.method();
//   }, 1000);
// }

// startLeakyInterval();
// Imagine at some point, myObject is conceptually "done with"
// but the interval started by startLeakyInterval is still running because the js engine holds a reference to the callback function. and things it is still needed to update the UI that might not still exist. we need to explicitly tell the js engine to clear the interval when we no longer need to use the callback function defined in the interval. Otherwise, the memory used by myObject will not be released, leading to a memory leak. we clear intervals and timeouts in scenarios where we completed a level in the game or when we no longer need to play the animation(say with a stop animation button click), or say when the component that started the interval is unmounted or removed frmo  application.

// how to solve this
// let intervalId;
// let myObject = {
//   data: "Some important data",
//   method: function() {
//     console.log(this.data);
//   }
// };

// function startCleanInterval() {
//   intervalId = setInterval(() => {
//     myObject.method();
//   }, 1000);
// }

// function stopCleanInterval() {
//   clearInterval(intervalId);
//   // Now that the interval is cleared, if 'myObject' is not referenced
//   // anywhere else, it becomes eligible for garbage collection.
// }

// startCleanInterval();
// // After some time or an event:
// // stopCleanInterval();

// II. Detaching unused Dom elements- When you manipulate the Document Object Model (DOM), you create and manage references to HTML elements. If you remove elements from the DOM but still maintain a JavaScript reference to them, those elements (and their associated data) cannot be garbage collected.Consider a scenario where you have a list of items. When you "remove" an item from the UI (e.g., using element.remove() or parentNode.removeChild()), the DOM node is no longer attached to the document. However, if your JavaScript code still holds a reference to that specific DOM node, it prevents the garbage collector from cleaning it up.
// <ul id="myList">
// <li id="item1">Item 1</li>
// <li id="item2">Item 2</li>
// </ul>

// const myList = document.getElementById('myList');
// const item1 = document.getElementById('item1');

// // Let's say we conceptually "remove" item1 from the UI
// myList.removeChild(item1);

// // LEAK: 'item1' variable still holds a reference to the detached DOM node.
// // If 'item1' is a global variable or part of a long-lived closure,
// // the detached node will remain in memory.
// console.log(item1.id); // Still logs "item1"

//how to avoid this
// const myList = document.getElementById('myList');
// let item1 = document.getElementById('item1');

// Remove from DOM
// myList.removeChild(item1);
// // CLEANUP: Nullify the reference
// item1 = null; // Now the detached DOM node is eligible for GC.

// other eg- A common subtle leak point is when you attach event listeners to DOM elements and then remove those elements from the DOM without removing the listeners. The event listener still holds a reference to the element and its scope.
// const button = document.getElementById('myButton');

// function handleClick() {
//   console.log('Button clicked!');
// }

// button.addEventListener('click', handleClick);

// Later, if we remove the button from the DOM:
// button.parentNode.removeChild(button);

// LEAK: The 'handleClick' function (and its closure)
// still references the button if the event listener wasn't removed.
// The button element itself will not be garbage collected.

// To prevent this:
// button.removeEventListener('click', handleClick);
// button.parentNode.removeChild(button);
// button = null; // And nullify the JS reference if no longer needed

// III.  Avoiding Global Variable Misuse- Global variables are accessible from anywhere in your code and persist for the entire lifetime of your application. This makes them a potential source of memory leaks if not managed carefully.If you store large objects or data structures in global variables and those objects are never set to null or re-assigned, they will remain in memory for the life of the application, even if they are logically no longer needed. This prevents the garbage collector from reclaiming their memory.
// let largeData = null;

// function processData() {
//   // Imagine this function is called once at the start of the app
//   largeData = new Array(1000000).fill('some string'); // A large array
//   // ... do something with largeData
// }

// processData();

// // LEAK: 'largeData' is a global variable. Even after 'processData' finishes
// // and the data is no longer actively used, it remains in memory.
// // It will never be garbage collected unless explicitly set to null.

//  To avoid this
// function processAndClearData() {
//   largeData = new Array(1000000).fill('another string');
//   // ... do something with transientLargeData

//   // CLEANUP: When done with it, explicitly clear the reference
//   largeData = null;
// }

// Iv. Accidental Globals- A common mistake is creating accidental global variables by forgetting to declare them with var, let, or const in non-strict mode.
// function accidentalGlobal() {
//   // In non-strict mode, 'myAccidentalGlobal' becomes a global variable
//   myAccidentalGlobal = "I'm a leak!";
// }

// accidentalGlobal();
// console.log(window.myAccidentalGlobal); // Accesses the global variable

// // To prevent this, always declare your variables:
// function properLocal() {
//   let myLocalVariable = "I'm local.";
// }





// 6. event delagation and es modules - Event delegation is a technique in JavaScript where you attach a single event listener to a parent element, instead of attaching individual event listeners to multiple child elements. This single listener then "listens" for events that bubble up from its children.When an event occurs on an HTML element (e.g., a click on a button), that event doesn't just happen on the target element. It also "bubbles up" the DOM tree, meaning it triggers on its parent, then its grandparent, and so on, all the way up to the document object.With event delegation, you place your event listener on a common ancestor of all the elements you're interested in.
{/* <ul id="myList">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
  const listItems = document.querySelectorAll('#myList li');
  listItems.forEach(item => {
    item.addEventListener('click', function() {//add event listener to each item
      console.log(this.textContent);
    });
  });

  //instead of adding event listener to each item, we can add it to the parent element
  document.getElementById('myList').addEventListener('click', function(event) {
    // Check if the clicked element (event.target) is an <li>
    if (event.target.tagName === 'LI') {
      console.log(event.target.textContent);
    }
  });

  // Adding new items automatically works
  const newItem = document.createElement('li');
  newItem.textContent = 'Item 4';
  document.getElementById('myList').appendChild(newItem); */}

  //other example
//   document.querySelector('.container').addEventListener('click', e => {
//   if (e.target.matches('.btn')) {
//     handler(e);
//   }
// });

//es modules - ES Modules (often referred to as ESM) are the official, standardized module system for JavaScript. 
//export 
// Exporting individual functions
// export function add(a, b) {
//   return a + b;
// }

// export function subtract(a, b) {
//   return a - b;
// }

// // Exporting a constant
// export const PI = 3.14159;

// // Exporting a default (only one per module)
// export default class Calculator {
//   constructor() {
//     console.log("Calculator created!");
//   }
//   multiply(a, b) {
//     return a * b;
//   }
// }

// //import 
// // Importing named exports
// import { add, subtract, PI } from './math.js';

// // Importing the default export (you can name it anything)
// import MyCalculator from './math.js';

// console.log(add(5, 3));      // Output: 8
// console.log(subtract(10, 4)); // Output: 6
// console.log(PI);            // Output: 3.14159

// const calc = new MyCalculator();
// console.log(calc.multiply(2, 6)); // Output: 12

//it provies seperation of concerns, better maintainability,encapsulation and reusability, understanding of code and easier debugging. 




// 7. Avoiding global state- When you declare variables or functions directly in the global scope, they become accessible from anywhere in your application. While this might seem convenient, it can lead to several issues:Naming Collisions: In larger applications or when using third-party libraries, different parts of your code might try to use the same variable or function names, leading to unexpected overwrites and bugs, maintainablity issues, Security Concerns: Malicious scripts could potentially alter global variables, compromising the integrity of your application.
//solution for encapsulation and avoiding global state
// I. Use IIFE (Immediately Invoked Function Expression) - An IIFE is a function that runs as soon as it is defined. It creates a new scope, preventing variables from leaking into the global scope.
// (function() {
//     // Variables and functions declared here are private to this IIFE
//     const myPrivateVariable = "I'm hidden!";

//     function myPrivateFunction() {
//         console.log(myPrivateVariable);
//     }

//     myPrivateFunction(); // This works within the IIFE
// })();

// // console.log(myPrivateVariable); // This would cause an error: myPrivateVariable is not defined

// II. Use modules -ES6 Modules are the modern and preferred way to organize JavaScript code. They provide a more robust and flexible system for encapsulation compared to IIFEs. Modules allow you to explicitly define what you want to export (make public) and what you want to keep private.  JavaScript modules allow you to encapsulate code in separate files, exporting only what you need to share with other parts of your application. This prevents global namespace pollution and makes your code more maintainable.
// Private variable
// const secret = "This is a secret message.";

// // Private function
// function internalHelper() {
//     console.log("This is an internal helper function.");
// }

// // Public function
// export function greet(name) {
//     internalHelper(); // Can access private functions
//     return `Hello, ${name}! ${secret}`;
// }

// // Another public variable
// export const VERSION = "1.0.0";

// //app.js (say)
// import { greet, VERSION } from './myModule.js';

// console.log(greet("Alice")); // Output: This is an internal helper function. Hello, Alice! This is a secret message.
// console.log(VERSION);       // Output: 1.0.0

// // console.log(secret); // This would cause an error: secret is not defined
// // internalHelper();   // This would cause an error: internalHelper is not defined




// 8. Debounce and throttling- Debouncing and throttling are performance optimization techniques used to limit the rate at which functions are executed, especially in response to high-frequency events like scroll, resize, input, or mousemove.

//Debounce ensures that a function is only called after a certain period of time has passed since the last event.it can be used for,  Search input suggestionsAuto-saving form fields, Resize window listener, Button click spam protection
// function debounce(fn, delay) {
//   let timeoutId;//This is a variable declared using let in the outer debounce function's scope. This is crucial because it creates a closure.timeoutId will store the ID returned by setTimeout(). This ID is used by clearTimeout() to cancel a pending timer.Because timeoutId is part of the closure, it persists across multiple calls to the inner (returned) function, allowing it to keep track of the timer.
//   return function (...args) {//The debounce function doesn't execute fn immediately. Instead, it returns a new function. This is the "debounced" version of fn.
//     clearTimeout(timeoutId);//Every time the debounced function is called, the first thing it does is clear any previously set timer. This is the core of debouncing. If you type "a", a timer starts. If you then type "b" before the "a" timer expires, the "a" timer is canceled.
//     timeoutId = setTimeout(() => fn.apply(this, args), delay);// : It ensures that the this context inside fn is the same as the this context when the debounced function was called. This is important for methods of objects,  It passes all the arguments (...args) that were received by the debounced function to the original function fn.
//   };
// }

// // Usage
// const searchHandler = debounce((query) => {//The debounce function returns a new function, which is then assigned to searchHandler. So, searchHandler is now our debounced function.
//   console.log("Searching for:", query);
// }, 300);

// document.getElementById("search").addEventListener("input", (e) => {
//   searchHandler(e.target.value);
// });

// Throttling ensures that a function is called at most once in a specified time interval, regardless of how many times the event occurs. It can be used for, Scroll events, Resize events, Mouse move events, Button click events, infinite scrolling
// function throttle(fn, limit) {
//   let lastRun = 0;
//   return function (...args) {
//     const now = Date.now();
//     if (now - lastRun >= limit) {
//       lastRun = now;
//       fn.apply(this, args);
//     }
//   };
// }

// // Usage
// const handleScroll = throttle(() => {
//   console.log("Scroll position:", window.scrollY);
// }, 200);

// window.addEventListener("scroll", handleScroll);

//debounce vs throttling 
// Debounce: Imagine you're typing into a search bar. You don't want to send a search request to the server with every single keystroke. You want to wait until the user has stopped typing for a short period before sending the request. This is what debouncing achieves.When a debounced function is called, a timer is started. If the function is called again before the timer expires, the previous timer is canceled, and a new one is started. The function only executes after the specified delay has passed without any subsequent calls. Imagine a busy person who keeps getting interrupted. They set a timer for 5 minutes. If someone interrupts them again before the 5 minutes are up, they reset the timer. They will only finally get to their task once 5 minutes have passed without any new interruptions.


// Throttle: Now, imagine you're scrolling down a very long page, and you want to trigger an animation or load more content when the user reaches a certain point. You don't want to trigger this function every single pixel the user scrolls. You want to trigger it at most once every, say, 200 milliseconds. This is where throttling comes in.When a throttled function is called, it executes immediately if a certain amount of time has passed since its last execution. If the function is called again within that delay, it will not execute until the delay has passed. It ensures that the function is called at a regular interval, no matter how frequently the event fires.



// 9. Meaningful naming- getUserById() is better than getData()


// 10. Small, Focused Functions- Functions should do one thing and do it well. This makes them easier to understand, test, and maintain. If a function is doing too much, consider breaking it down into smaller functions that each handle a specific task. This is often referred to as the Single Responsibility Principle (SRP).


// 11. Use guard clauses
//function processUser(user) {
//   if (!user) return;
//   if (!user.isActive) return;
  // Do something
// }



// 12. DRY(dont repeat yourself) and Seperation of concerns.



// 13. using document fragment for adding multiple elements to the DOM- A DocumentFragment is a lightweight container that can hold multiple nodes (elements, text, etc.) without being part of the main DOM tree. When you want to add multiple elements to the DOM, using a DocumentFragment can improve performance by reducing the number of reflows and repaints in the browser.

// Example: Inefficient (Appending one by one)
// <ul id="myList"></ul>
// ```javascript
// // Inefficient: Appending list items one by one
// const list = document.getElementById('myList');
// for (let i = 0; i < 1000; i++) {
//     const listItem = document.createElement('li');
//     listItem.textContent = `Item ${i}`;
//     list.appendChild(listItem); // Each append triggers a potential reflow
// }

// Example: Efficient (Using DocumentFragment)
// <ul id="myListFragment"></ul>
// ```javascript
// // Efficient: Using DocumentFragment for batch updates
// const listFragment = document.getElementById('myListFragment');
// const fragment = document.createDocumentFragment();

// for (let i = 0; i < 1000; i++) {
//     const listItem = document.createElement('li');
//     listItem.textContent = `Item ${i}`;
//     fragment.appendChild(listItem); // Appending to the fragment doesn't trigger reflows
// }

// listFragment.appendChild(fragment); // Only one reflow when the entire fragment is appended




// 14. Lazy Loading Images and Components- Images are often the heaviest assets on a web page. Lazy loading images means they won't be downloaded until they are about to be displayed to the user, typically as they scroll into view.

// a. Native loading="lazy" Attribute

// b. Using Intersection Observer API (for more control or older browsers)
{/* <div class="container mx-auto p-4">
    <h2 class="text-2xl font-bold mb-4">Lazy Loaded Images via Intersection Observer</h2>
    <!-- Placeholder images to ensure they don't load initially -->
    <img data-src="https://placehold.co/600x400/FF5733/FFFFFF?text=Image+1" alt="Placeholder Image 1" class="lazy-image w-full h-auto rounded-lg shadow-md mb-4" style="min-height: 200px; background-color: #f0f0f0;" />
    <img data-src="https://placehold.co/600x400/33FF57/000000?text=Image+2" alt="Placeholder Image 2" class="lazy-image w-full h-auto rounded-lg shadow-md mb-4" style="min-height: 200px; background-color: #f0f0f0;" />
    <img data-src="https://placehold.co/600x400/3357FF/FFFFFF?text=Image+3" alt="Placeholder Image 3" class="lazy-image w-full h-auto rounded-lg shadow-md mb-4" style="min-height: 200px; background-color: #f0f0f0;" />
    <img data-src="https://placehold.co/600x400/FFFF33/000000?text=Image+4" alt="Placeholder Image 4" class="lazy-image w-full h-auto rounded-lg shadow-md mb-4" style="min-height: 200px; background-color: #f0f0f0;" />
    <img data-src="https://placehold.co/600x400/A333FF/FFFFFF?text=Image+5" alt="Placeholder Image 5" class="lazy-image w-full h-auto rounded-lg shadow-md mb-4" style="min-height: 200px; background-color: #f0f0f0;" />
</div>

<script>
    document.addEventListener("DOMContentLoaded", function() {
        const lazyImages = document.querySelectorAll('.lazy-image');

        // Check if Intersection Observer is supported
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    // If the element is intersecting the viewport
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        // Get the actual image URL from data-src
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.src = src; // Set the src to load the image
                            img.removeAttribute('data-src'); // Remove data-src after loading
                            observer.unobserve(img); // Stop observing once loaded
                        }
                    }
                });
            }, {
                // Options for the observer (optional)
                rootMargin: '0px 0px 100px 0px', // Start loading when 100px from viewport bottom
                threshold: 0 // As soon as any part of the target is visible
            });

            lazyImages.forEach(img => {
                observer.observe(img); // Start observing each lazy image
            });
        } else {
            // Fallback for browsers that don't support Intersection Observer
            // Load all images immediately (no lazy loading)
            lazyImages.forEach(img => {
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                }
            });
            console.warn('Intersection Observer not supported. All images loaded immediately.');
        }
    });
</script> */}


//lazy laading components can be done with combination of skeleton loaders and intersection observer API.
{/* <div class="container mx-auto p-4">
    <h2 class="text-2xl font-bold mb-4">Lazy Loaded Components/Content</h2>

    <!-- Placeholder for a lazy-loaded "About Us" section -->
    <div id="aboutUsPlaceholder" class="lazy-component-placeholder bg-blue-100 p-6 rounded-lg shadow-md mb-8 text-center text-blue-800" style="min-height: 150px;">
        <p>Loading About Us section...</p>
        <div class="animate-pulse flex space-x-4 mt-4 justify-center">
            <div class="rounded-full bg-blue-200 h-10 w-10"></div>
            <div class="flex-1 space-y-4 py-1">
                <div class="h-4 bg-blue-200 rounded w-3/4"></div>
                <div class="space-y-2">
                    <div class="h-4 bg-blue-200 rounded"></div>
                    <div class="h-4 bg-blue-200 rounded w-5/6"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Placeholder for a lazy-loaded "Contact Form" component -->
    <div id="contactFormPlaceholder" class="lazy-component-placeholder bg-green-100 p-6 rounded-lg shadow-md mb-8 text-center text-green-800" style="min-height: 200px;">
        <p>Loading Contact Form...</p>
        <div class="animate-pulse flex space-x-4 mt-4 justify-center">
            <div class="flex-1 space-y-4 py-1">
                <div class="h-4 bg-green-200 rounded w-full"></div>
                <div class="h-4 bg-green-200 rounded w-full"></div>
                <div class="h-8 bg-green-200 rounded w-1/2 mx-auto"></div>
            </div>
        </div>
    </div>

    <!-- The actual content that will be loaded (initially hidden or empty) -->
    <template id="aboutUsContent">
        <div class="bg-blue-500 text-white p-8 rounded-lg shadow-xl mb-8">
            <h3 class="text-3xl font-bold mb-4">About Our Company</h3>
            <p class="text-lg">We are a leading provider of innovative solutions, dedicated to empowering businesses and individuals through technology. Our mission is to create user-friendly and impactful digital experiences.</p>
            <p class="mt-4">Founded in 2020, we have grown rapidly, thanks to our commitment to quality and customer satisfaction. Our team comprises passionate experts in various fields, working collaboratively to achieve excellence.</p>
        </div>
    </template>

    <template id="contactFormContent">
        <div class="bg-green-500 text-white p-8 rounded-lg shadow-xl">
            <h3 class="text-3xl font-bold mb-4">Get in Touch!</h3>
            <form class="space-y-4">
                <div>
                    <label for="name" class="block text-sm font-medium">Name</label>
                    <input type="text" id="name" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-black" />
                </div>
                <div>
                    <label for="email" class="block text-sm font-medium">Email</label>
                    <input type="email" id="email" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-black" />
                </div>
                <div>
                    <label for="message" class="block text-sm font-medium">Message</label>
                    <textarea id="message" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-black"></textarea>
                </div>
                <button type="submit" class="w-full bg-indigo-700 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition duration-300">Send Message</button>
            </form>
        </div>
    </template>
</div>

<script>
    document.addEventListener("DOMContentLoaded", function() {
        // Function to load content into a placeholder
        function loadContent(placeholderId, contentTemplateId) {
            const placeholder = document.getElementById(placeholderId);
            const contentTemplate = document.getElementById(contentTemplateId);

            if (placeholder && contentTemplate) {
                // Clone the content from the template
                const content = contentTemplate.content.cloneNode(true);
                // Replace the placeholder with the actual content
                placeholder.replaceWith(content);
                console.log(`Content for ${placeholderId} loaded.`);
            }
        }

        // Initialize Intersection Observer for lazy components
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const placeholder = entry.target;
                        const id = placeholder.id;

                        // Based on the placeholder ID, load the corresponding content
                        if (id === 'aboutUsPlaceholder') {
                            loadContent('aboutUsPlaceholder', 'aboutUsContent');
                        } else if (id === 'contactFormPlaceholder') {
                            loadContent('contactFormPlaceholder', 'contactFormContent');
                        }
                        observer.unobserve(placeholder); // Stop observing once loaded
                    }
                });
            }, {
                rootMargin: '0px 0px 50px 0px', // Load when 50px from viewport bottom
                threshold: 0
            });

            // Observe each lazy component placeholder
            const lazyComponentPlaceholders = document.querySelectorAll('.lazy-component-placeholder');
            lazyComponentPlaceholders.forEach(placeholder => {
                observer.observe(placeholder);
            });
        } else {
            // Fallback: Load all components immediately if Intersection Observer is not supported
            console.warn('Intersection Observer not supported. All components loaded immediately.');
            loadContent('aboutUsPlaceholder', 'aboutUsContent');
            loadContent('contactFormPlaceholder', 'contactFormContent');
        }
    });
</script> */}




// 15.  Avoid forEach in Performance-Critical Loops- While forEach provides a convenient and readable way to iterate over arrays, it's generally slower than traditional for loops, for...of loops, or while loops, especially in performance-critical sections of your code. This is because forEach introduces a function call for each iteration, which adds overhead.It can be used For most general-purpose array iterations where performance isn't the absolute top priority (e.g., iterating over a small array to apply a simple transformation), forEach remains a perfectly acceptable and often more readable choice. The performance difference often becomes noticeable only with very large datasets or in loops that run thousands of times per second.



// 16. Avoid Layout thrashing- Layout thrashing, also known as "forced synchronous layout" or "layout jank," is a performance anti-pattern in web development that occurs when the browser is forced to perform a recalculation of layout (reflow) multiple times in a short period. This happens when JavaScript code repeatedly reads computed styles or dimensions of an element after modifying those styles or dimensions, before the browser has a chance to render the changes

/*
How the Browser Renders a Page (Simplified):
Parsing: HTML is parsed into a DOM (Document Object Model) tree. CSS is parsed into a CSSOM (CSS Object Model) tree.

Render Tree Construction: The DOM and CSSOM are combined to form a render tree, which contains only the visible elements with their computed styles.

Layout (Reflow): The browser calculates the exact position and size of all elements in the render tree. This is a computationally expensive process as it often affects other elements on the page.

Paint: The pixels for each element are drawn on the screen.

Composite: Layers are combined to form the final image on the screen.
*/

/*
What Causes Layout Thrashing?

The key is that the browser tries to optimize performance by batching layout calculations. When you change an element's style or dimension using JavaScript, the browser usually marks that change as pending and waits until it absolutely needs to perform a layout. This allows it to apply multiple changes in one go.

However, if your JavaScript code then reads a property that depends on the layout (like offsetHeight, scrollWidth, getBoundingClientRect(), getComputedStyle(), etc.) immediately after modifying a style that affects the layout, the browser is forced to:

Apply the pending style changes immediately.
Perform a synchronous layout calculation (reflow).
Return the requested computed value.
If this pattern of "write then read" happens in a loop or repeatedly in quick succession, you're essentially forcing the browser to perform a layout calculation on every iteration or every time this pattern occurs. This is layout thrashing.
*/

// BAD EXAMPLE - Layout Thrashing!
// function throttleLayoutThrashing() {
//     const elements = document.querySelectorAll('.item');
//     for (let i = 0; i < elements.length; i++) {
//         const el = elements[i];

//         // Write: Modifies a style that affects layout
//         el.style.width = (el.offsetWidth + 10) + 'px'; // Reading el.offsetWidth here causes a forced layout

//         // Read: Reads a computed style/dimension
//         console.log(el.offsetHeight); // This read forces a layout after the previous write
//     }
// }
/*
el.style.width = ... modifies the width. The browser marks this as a pending style change.
el.offsetWidth immediately tries to read the computed width. To give you the correct, up-to-date width, the browser must apply the pending width change and re-layout the element (and potentially its neighbors) before returning offsetWidth.
Then console.log(el.offsetHeight) reads another computed style, forcing another layout.
This happens for every element in the loop, leading to a "thrashing" effect where the browser is constantly recalculating layout.
*/

/*
Symptoms of Layout Thrashing:

Jank and Choppiness: The UI appears to stutter, freeze, or skip frames, especially during animations or scrolling.
Slow Performance: Your JavaScript execution times will be longer than expected.
High CPU Usage: The browser's layout engine will be working overtime.
DevTools Warnings: Performance monitoring tools in browser developer tools (like Chrome DevTools' Performance tab) will often highlight frequent "Recalculate Style" and "Layout" events.
*/

// GOOD EXAMPLE - Avoiding Layout Thrashing
// function avoidLayoutThrashing() {
//     const elements = document.querySelectorAll('.item');
//     const initialWidths = [];

//     // Phase 1: Read all dimensions
//     for (let i = 0; i < elements.length; i++) {
//         initialWidths.push(elements[i].offsetWidth);
//     }

//     // Phase 2: Write all modifications
//     for (let i = 0; i < elements.length; i++) {
//         elements[i].style.width = (initialWidths[i] + 10) + 'px';
//     }
// }