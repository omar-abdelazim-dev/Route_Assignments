/* 1.What is the difference between forEach and for...of? When would you use each?

1-
forEach: is anarray method that runs a function for every item in an array.can't use break or continue to stop or skip iterations,and return only exits the current callback iteration, not the loop,nd it only works on arrays
for...of: is a JavaScript loop that works with arrays,strings or any iterable,, and supports break,continue and return and More flexible than forEach
2-
i use forEach for simple array iteration where i don't need to exit early.and i use for...of when i need to iterate over non array iterables or when i need the ability to break/continue out of the loop

----------------------------

 2.What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

1-Hoisting is when javascript moves a variable and function declarations to the top of their scope during the compilation,before the code executes. var declarations and function declarations are hoisted and initialized as undefined value
example:
console.log(x); // undefined
var x = 5;

Omar(); // "my name is Omar" (function declarations are fully hoisted)
function Omar() {
  console.log("my name is Omar");
}


2-let and const are also hoisted, but they are not initialized. The span between the start of the block and the line where they're declared is called the Temporal Dead Zone (TDZ) when referencing the variable in that zone throws a ReferenceError

example:
console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;
--------------------------
3. What are the main differences between == and ===?

1- ===  compares  value and type, == converts the operands to a common type before comparing
example:
21 == "21";     // true  (string coerced to number)
21 === "21";    // false (different types)

null == undefined;  // true
null === undefined; // false

"" == 0;   // true  (both coerced to 0)
"" === 0;  // false

------------------

4. Explain how try-catch works and why it is important in async operations.

1-try-catch lets you run code that might throw an error inside the try block and if an error is thrown control jumps to the catch block instead of crashing the program
2-In async operations errors  don't happen synchronously so try-catch around a promise call won't catch them unless you use async/await it works with try-catch naturally because await pauses execution until the promise settles, and a rejection is thrown as a catchable error:
 
async function fetchData() { // async function to fetch data
  try { // try block to catch errors
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    return data;
  } catch (error) { // catch block to handle errors
    console.log("Request failed:", error.message);
  }
}

--------------

5. What's the difference between type conversion and coercion? Provide examples of each.

1-Type conversion is when the developer converts a value from one type to another using a function or operator.

example:
Number("123");   // 123
String(123);      // "123"
Boolean(0);       // false


2-Type coercion is when JavaScript automatically converts a value's type
example:
"5" + 1;     // "51"  (number coerced to string, then concatenated)
"5" - 1;     // 4     (string coerced to number, then subtracted)
if ("0") {}  // truthy, "0" is a non-empty string, no coercion issue here
if (0) {}    // falsy, 0 is coerced to false in a boolean context
------------------
*/