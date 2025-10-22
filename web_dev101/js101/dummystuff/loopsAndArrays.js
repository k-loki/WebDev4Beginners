

// for (let i = 1; i<=5; i++) {
//     console.log(i)
// }


const arr = ["a", "b", "c", "d", 'e']

// iterates through objects of array
for (let i of arr){  
    console.log(i)
    }
    
// iterates through index of array (for objects iterates through keys)
// iterates through properties of objects (rather than objects)
for (let i in arr){
    console.log(i)
}

let i = 0;
while (i<10) {
    console.log("somethign")
    i = 10
}


let obj = {
    "a" : "one",
    "b" : "two",
    "c" : "three",
    "d" : "four"
}


// console.log(obj)
// console.log(typeof obj)


for (i in obj){
    console.log(i)
}

// obj is not iterable...  so below code throws error
// for (i of obj){
//     console.log(i)
// }

/*
Notes :

Do not confuse JavaScript Objects for JSON objects...
JSON objects are understandble by all languages (only strings and numbers of key value pairs)

Key diff: JavaScript Objects allow JavaScript functions :)


const declartion of array doesn't mean array is immuatable
the pointer/reference to the array is immuatable but the objects in the array are always mutable.


*/

arr.push(obj)
console.log("Len of arr: ", arr.length)
arr.pop()
console.log("Len of arr: ", arr.length)


arr.forEach(addOne)

function addOne(letter) {
    console.log(letter)
}


console.log(arr)