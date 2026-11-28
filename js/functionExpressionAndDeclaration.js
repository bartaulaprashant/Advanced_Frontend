/*
Function Declaration

A function declaration is a statement that defines a named function.
It starts with the function keyword, followed by the function name, a list of parameters in parentheses, and the function body in curly braces.
Function declarations are hoisted, meaning they are moved to the top of their scope before the code is executed. This allows you to call the function before it is declared in the code.
They are processed before any code is executed, making them visible throughout their scope.
Function declarations are suitable for recursive functions or when calling a function before its definition.

Function Expression
A function expression is a way to define a function as part of an expression, often assigned to a variable.
It also starts with the function keyword, followed by an optional function name (often omitted for anonymous functions), a list of parameters in parentheses, and the function body in curly braces.
Function expressions are not hoisted, so they must be defined before they can be used.
They are executed at the point where they are defined in the code.
Function expressions are more flexible, allowing for anonymous functions, closures, and immediate invocation.
They are ideal for callbacks, event handlers, and when you need to define a function within an expression. */

// Function Declaration
function add(a, b) {
  return a + b;
}

// Function Expression
const subtract = function(a, b) {
  return a - b;
};

// Anonymous Function Expression
const multiply = (a, b) => a * b;