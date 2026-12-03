//* 1. Convert the string "123" to a number and add 7. (0.5 Grade)
//* Output Example: 130 

function ConvertString(str) {
   return Number(str) + 7;
}
console.log(ConvertString("123"))

////////////////////////////////////////////////////////////////////////////////////*

//* 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade) 
//* • Input Example: 0 
//* •  Output Example: "Invalid"

function checkFalsy(variable){
    if(!variable){
        return "Invalid";
    }else{
        return "Valid"
    }
}
console.log(checkFalsy(0));

//////////////////////////////////////////////////////////////////////////////////////*

//* 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//* • Output Example:1, 3, 5, 7, 9
    
    for(let i = 1 ; i <= 10 ; i++){
        if(i % 2 === 0){
            continue;
        }
            console.log(i);
            
    }

////////////////////////////////////////////////////////////////////////////////////*

//* 4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade) 
//* • Input Example: [1, 2, 3, 4, 5] 
//* • Output Example: [2,4] 

let getEven = (arr) => arr.filter((x) => x % 2 === 0);

console.log(getEven([1,2,3,4,5,6]));


////////////////////////////////////////////////////////////////////////////////////*

//* 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//* • Input Example: [1, 2, 3], [4, 5, 6]
//* • Output Example: [1, 2, 3, 4, 5, 6]


function mergeTwoArrays(arr1,arr2){
    return [...arr1,...arr2];
}

console.log(mergeTwoArrays([1, 2, 3], [4, 5, 6]));

////////////////////////////////////////////////////////////////////////////////////*

//* 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade) 
//* • Input Example: 2 
//* • Output Example: “Monday” 

let getDay = (day)=>{

switch (day) {
    case 1:
        return "Sunday";
        
    case 2:
       return "Monday";
        
    case 3:
       return "Tuesday";
        
    case 4:
        return "Wednesday";
        
    case 5:
       return "Thursday";
        
    case 6:
      return "Friday";
        
    case 7:
       return "Saturday";
        
    default:
        return "Invalid Day";
}

}

console.log(getDay(2));


////////////////////////////////////////////////////////////////////////////////////*

//* 7. Create an array of strings and return their lengths using map method (0.5 Grade)
//* • Input: ["a", "ab", "abc"]
//* • Output Example: [1, 2, 3]

let getLengths = (arr) => arr.map((x)=>x.length);

console.log(getLengths(["a", "ab", "abc"]));

////////////////////////////////////////////////////////////////////////////////////*
//* 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
//* • Input Example: 15
//* • Output Example: “Divisible by both”

function checkNumber(num){
if(num % 3 === 0 && num % 5 === 0){
   return "Divisible by both"; 
    }else{
        return "Not divisible by both";
    }
}
console.log(checkNumber(15));

////////////////////////////////////////////////////////////////////////////////////*

//* 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//* • Input Example: 5
//* • Output Example: 25

let squareNumber = (num)=> num **2; 
console.log(squareNumber(5));



////////////////////////////////////////////////////////////////////////////////////*

//* 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//* • Input Example: const person = {name: 'John', age: 25}
//* • Output Example: 'John is 25 years old'

const formatPerson = ({name , age})=> `${name} is ${age} years old`;

const person = {
    name : "Sha3ban",
    age : 24
}

console.log(formatPerson(person));



////////////////////////////////////////////////////////////////////////////////////*

//* 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//* • Input Example: 1, 2, 3, 4, 5
//* • Output Example: 15

function sumNumbers(...numbers){
    return numbers.reduce((total , num) => total + num , 0);
}

console.log(sumNumbers(2,1,9,5,4));



////////////////////////////////////////////////////////////////////////////////////*


//* 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
//* • Output Example: “Success”

const getMessage = ()=>{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    })
}

const print = async ()=>{
    console.log(await getMessage());   
}

print();


////////////////////////////////////////////////////////////////////////////////////*

//* 13. Write a function to find the largest number in an array. (0.5 Grade)
//* • Input Example: [1, 3, 7, 2, 4]
//* • Output Example: 7

const getLargestNumber = (arr) => Math.max(...arr);
    
    
     {
   let max = arr[0];
    for(let i = 0 ; i < arr.length ; i++){
      if( arr[i] > max){
            max = arr[i];
       }
   }
    return max;
    
 }

console.log(getLargestNumber([1, 3, 7, 19, 14]));



////////////////////////////////////////////////////////////////////////////////////*

//* 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//* • Input Example: name: "John", age: 30}
//* • Output Example: ["name", "age"]

function getKeys (obj){
    return Object.keys(obj);
}

const user = {
    name : "Sha3ban",
    age : 24,
    gender : "male"
}

console.log(getKeys(user));

////////////////////////////////////////////////////////////////////////////////////*

//* 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//* • Input: "The quick brown fox"
//* • Output: ["The", "quick", "brown", "fox"]

function splitString(str){
    return str.split(" ");
}

console.log(splitString("my name is Sha3ban"));

////////////////////////////////////////////////////////////////////////////////////*




