const { error } = require("console")

// --------------------------1. What Is an Array?--------------------------------
1.

// An array is an ordered collection of values.

2.

// Each value has a unique index (position).

3.

// Index always starts at 0.

4.

30

5.

3

// --------------------------2. Creating Arrays---------------------------------

1.

// there are two way of creating array are:-
// 1. Using square brackets (recommended)
// const students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];
// 2. Using the Array constructor (less common)
// const marks = new Array(85, 90, 78);

2.

// using square brackets is recommended for creating array in js 

3.

// const students=["Jenil", "Mahir", "Priyesha","Yashvi"]
// console.log(students)

4.

// const marks = new Array(85,90,78)
// console.log(marks)

5.

// new Array


// --------------------------3. Accessing Values in an Array---------------------------------

1.

// let a=[1,2,3,4,5]
// console.log(a[85])

2.

// Jenil

3.

// Priyesha

4.

// undefiend

5.

// console.log(color[0])

// --------------------------4. Updating Values---------------------------------

1.

// let a=[1,2,3,4]
// a[2]=54
// console.log(a)

2.

// var marks=[80,75,90]
// marks[5]=95
// console.log(marks)

3.

// [ 80, 95, 90 ]

4.

// flase

5.

// yes we can update the array an index that is outside the bonds but the between space is created and the array called the sparce array 
// ex :-[ 80, 75, 90, <2 empty items>, 95 ]


// --------------------------5. Array Length---------------------------------

1.

// length is the built-in property available to find the length of array 

2.

3

3.

0

4.

// because it help to find the lenght of array 

5.

// no it is bilt in function


// --------------------------6. Looping Through Arrays---------------------------------


1. 

// there are two type of loops for iterating PassThrough an array are:
// -for loop
// -while loop
// -for of loop

2.

// a.lenght-1

3.

// at end of loop 

4.

// let students=["Jenil", "Mahir", "Priyesha", "Yashvi"];
// for(let i=0;i<students.length;i++){
    //     console.log(students[i])
// }


5.

// it was out of range and it give nan 

6.

// let subjects=["math","eng","hindi","science"]
// for(let subject of subjects){
//     console.log(subject)
// }

7.

// it make it eaysier to extract all item of array without and condition 

8.

// it will give ReferenceError and ) is also give error SyntaxError


// --------------------------7. Adding Elements to Arrays---------------------------------

1.

// push() method 

2.

// unshift() method 

3.

// let nums=[1,2,3]
// nums.push(4)
// console.log(nums)

4.

// let nums=[1,2,3]
// nums.unshift(0)
// console.log(nums)

5.

// true

// --------------------------8. Removing Elements---------------------------------

1.

// pop() method 

2.

// shift() method 

3.

// it will remove the last Element of array 
// [100, 200, 300, 400]

4.

// it will remove the Element of array from start
// [200, 300, 400, 500] 

5.

// modified the array 


