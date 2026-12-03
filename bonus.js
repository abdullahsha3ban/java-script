// Write a function createCounter. It should accept an initial integer init. It should return an object with three functions.

// The three functions are:

// increment() increases the current value by 1 and then returns it.
// decrement() reduces the current value by 1 and then returns it.
// reset() sets the current value to init and then returns it.

const createCounter = (init)=> {
    let number = init;

    let increment = ()=> ++number;

    let decrement = ()=> --number;

    let reset = ()=> number = init;

    return{
        increment,
        decrement,
        reset
    }
}

const counter = createCounter(10);

console.log(counter.increment()); //11
console.log(counter.decrement()); // 10
console.log(counter.decrement()); // 9
console.log(counter.reset()); // 10

