// this is a special keyword in JavaScript that refers to the object
// that is currently calling the function.


// 1. this in global scope--------------
// In the global scope, `this` refers to the global object. ie in browsers, it refers to `window`.

// console.log(this);




// 2. this in a function---------------
// In a regular function, `this` refers to the global object in non-strict mode
// and is `undefined` in strict mode.

// "use strict";

// function x(){
//     console.log(this);
// }

// x();
// :so if the value of this is undefined/null then it will be set to the global object





// 3. this in an object method---------------
// In an object method, `this` refers to the object that the method is called on.

// const obj = {
//     name: "John",
//     greet: function() {
//         console.log(this);
//         console.log(this.name);
//     }
// }
// obj.greet();
// The `this` keyword refers to the `obj` object, and `this.name` accesses the `name` property of that object.




// 4. this in an arrow function---------------
// In a arrow function, `this` does not refer to the outer object. 
// Instead, it refers to the global object in non-strict mode or is `undefined` in strict mode.

// const obj2 = {
//     name:"Jane",
//     greet: () => {
//         console.log(this);
//     }
// }
// obj2.greet();
//: this behaves like it is in a global scope,retains the value of enclosing lexical context.



// 5. this in an nested arrow function---------------
// In an arrow function, `this` is lexically bound, meaning it retains the value

// const obj3 = {
//     name:"Doe",
//     greet: function() {
//         const x = () => {
//             console.log(this);
//         }
//         x();
//     }
// }
// obj3.greet();
        // of `this` from the surrounding context, which is the object itself in this case