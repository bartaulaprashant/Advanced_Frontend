## Js basics 
- go over basics from w3 school or mdn web docs

## Javascript under the hood 
-JavaScript, in its original design, is intended to run within a web browser. Web browsers provide the runtime environment, including the JavaScript engine, that allows JavaScript code to execute.To run JavaScript outside of a browser, a runtime environment like Node.js is needed. Node.js uses the V8 JavaScript engine (the same engine used by Chrome) and provides additional functionalities that are not available in browsers, such as file system access, network capabilities, and more.
- Javscript is single threaded, that means every operation like function calls, dom manipulation, consoles logs etc are executed line by line in sequential order by default.
- Javascript by default is a synchronous language with asynchronous capabilities using browser apis like async await.
#### call stack
- basically stack of functions to be executed
- manages execution context, at the bottom of the stack there is something called Global execution context
- suppose there are 3 functions or operations then we call them in global scope one by one. then the first function call will get added to the call stack, when it finish executing and pops out. then second function gets added and so on. similarly if we have 2 function and one function is called inside another then the function call gets added in call stack, and when the inner function gets called from the mai function this time the second function gets added to the top of stack and executes. then when it finishes executing it pops and and the rest of the main function runs and when it finishes executing its poped out of call stack. 

####  Execution context 
- when you run  any javscript a special environment is created to handle the execution of code, this is called execution context. The function execution context is created when you call a function and a global execution context is created as soon as  you run your scripts in the browser. it contains currently running code and everything that aids its execution. This context contains memory that contains all variables and constants for executing the code and the global execution container where the actual code runs line by line.
Now in the global execution container their is functio execution context with its own memory heap and execution container. 

##### process of execution context 
- a new global object is created (browser: window, nodejs : global)
- creates 'this' object and binds it to global object 
-  setup memory heap for storing variables and functions  in global execution context and set it to undefined 
 
- executes code line by line 
- creates new execution context for each function call 


- example 
var x=10;
var y=20;
 function getSum(x, y){
    var sum = x + y;
    return sum;
 }
 var sum=getSum(x, y);


creation phase 
 - in this example firstly the x, y variable is allocated memory and stores undefined
 - similaryle getsum function is allocated memery and stores all code 
 - sum var is allocated memeory and stores  undefined

execution phase 
- places value of 10 in x and 20 in y
- skips function because there is nothing to execute 
- invokes the getsum function and creates a new function execution context and getsum is added to call stack.

function EC creation phase 
- x and y var is allocated memory and store undefined, similar for sum var 

function Ec execution phase 
- x and y are assigned value
- calculation is done and stores in sum variable 
- return tells the function EC to return to the global execution context with sum=.. value
- returned value is put in sum varible in global scope
- function is removed from call stack 
- if another function EC exists then it is executed same way 


- if you see the source tab in developer option you can see the getsum function getting added to the global objects during creation phase


## hoisting 
-  hoisting refers to proecss where the interpreter appear not actually move the declaration of function and variables to the top of the scope prior the execution phase. This kind of means we can call a function before its declaration down below in tht code. what happens is during the creation phase your function is stored in memory heap, so you can call it in your code prior to declaration. now if i try to use a var variables prior to declaration it would return undefined because it is stores as undefined in the creation phase in you r memory heap as explained above. hoisting is purely for theoretical knowledge about js it is not preferred to be used in projects.

### why only let and function appears to be able to be hoisted 
- because var is global scope(means variable declare in if else block can be accesible globally but not function block, function block variables can be accessed outside functions) and let and const are block scoped(means variables declared in block an only be accessible in block)
- during creation phase variables declared with let and const are infact hoisted but they are not kept in global object instead they are put in aonther object called the Temporal dead zone from which they are inaccesible. 


### let const and var
- var can be redeclared and re assigned(var a=50;
 var a=20;)  
- let can be reassigned but not redeclared in the same scope(let a=50; let a=20;(error);  a=20;(correct))
- cannot be redeclared in same scope and reassigned after initial assignment. 

## Event loop 
- when you use browser apis like settimeout, setinterval or use some async call back functions then insuch cases the callbacks gets added to task queue(first in first out). then the event loop adds the callback on top of the queue to the callstack, and when the operation is done event loop again checks for queue and add tasks to callstack. 