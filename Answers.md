# 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)

**forEach** 

- forEach is an array method that executes a callback function for each element in the array.
- It does not return a new array.
- You cannot use break or continue inside forEach.
- It is useful when you want to perform an action on every array element.

**for...of** 

- for...of is a loop used to iterate over iterable objects such as arrays, strings, and maps.
- You can use break and continue to control the loop.
- It is useful when you need more control over the iteration.

**Example**

```javascript
const numbers = [1, 2, 3, 4];

// Using forEach
numbers.forEach((num) => {
    console.log(num);
});

// Using for...of
for (const num of numbers) {
    console.log(num);
}

```
# 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)

**Hoisting**

Hoisting is JavaScript's behavior of processing variable and function declarations before executing the code.

Variables declared with var are hoisted and initialized with undefined.

Function declarations can be called before their definition.

**Example:**

```js

console.log(x); // undefined
var x = 10;

sayHello(); // Hello

function sayHello() {
    console.log("Hello");
}

```

**Temporal Dead Zone (TDZ)**

TDZ is the period between entering a scope and initializing a variable declared with let or const.

Accessing the variable during this period causes a ReferenceError.

**Example:**

```js

console.log(age); // ReferenceError

let age = 24;

```
The main difference:

Hoisting explains how JavaScript handles declarations before execution, while TDZ prevents accessing let and const variables before they are initialized.

# 3. What are the main differences between == and ===? (0.5 Grade)

`==` compares values with type conversion, while `===` compares both value and data type without type conversion.

# 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)

try: Contains the code that might cause an error.

catch: Handles the error if one occurs inside the try block.

In async operations, try-catch is important because it helps handle errors from asynchronous tasks, such as API requests, and prevents the application from crashing unexpectedly.

**Example:**

```js

async function getData() {
    try {
        const response = await fetch(url);
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

```

# 5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

**Type Conversion**

Type conversion means changing a value from one data type to another manually using functions like Number(), String(), or Boolean().

Example:
```js
console.log(String(100)); // "100"
console.log(Number("100")); // 100
```
**Type Coercion**

Type coercion means JavaScript automatically converts a value from one data type to
another.

Example:

String + Number

```js

console.log("10" + 5); // "105"
//The + operator concatenates when one operand is a string.

console.log("10" - 5); // 5 
//JavaScript converts "10" to a number before subtraction.
```
Main Difference: Type conversion is explicit (manual), while type coercion is implicit (automatic).



