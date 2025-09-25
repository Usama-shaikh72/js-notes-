//arrow function example 
//  const sayhello= name => console.log("hello"+name);
//  sayhello("usama")

// NaN example 
// let a= "ab"/2;
// document.writeln(a);


// callback 

// example:
// function greet(callback){
//     console.log("hi");
//     callback()
// }
// greet(() => console.log("goodbye"))



// how to reverse the string in the js 

// let str="amasU"
// let reversed=str.split('').reverse().join('');
// document.writeln(reversed)



// destructuring array
// let color=["red","blue","green"];
// let [x,y,z]=color;
//  document.writeln(x);
//  document.writeln(y);
//  document.writeln(z);


// Map()
// let x=[1,2,3].map(x=> x+1);
// console.log(x);


// foreach()
// let arr = [1, 2, 3];
// let x = []; // we'll collect results manually
// arr.forEach(num => {
//   x.push(num + 1);  // add transformed value into new array
// });
// console.log(x); 


// spread operator 
// copying array using spread array
// let a=[1,3,4]; 
// let b=[...a];
// console.log(b);// copy the array elements of a into b

// merge array using spread operator
// let a=[1,3,4];
// let b=[5,6,7];
// let merged=[...a,...b]
// console.log(merged)



// typeof operator: 
// returns the datatype of a value
//eg:
// console.log(typeof "hello")

// error handling in js 
// using try...catch block
// example:
// try{
//     let x=y+3;  //y is not define->error 
// }catch(error){
//     console.log("something went wrong",error.message);
// }




// find the duplicates in an array 
// let arr = [1, 2, 3, 4, 2, 5, 1, 6, 3];

// let duplicates = arr.filter((item, index) => arr.indexOf(item) !== index);

// console.log([...new Set(duplicates)]);




// new()
// function Car(brand, price){
//     this.brand =brand;
//     this.price =price;
// }
// let c1= new Car("mclaren", 100000000.0);
// console.log(c1.brand);
// console.log(c1.price);



//template litrals 
// The template litrals are the new ways to work with the strings 
//it is introdued in es6
//here are some features of it 

// 1.string interpolation
// example
// let name= "usama shaikh";
// let age= 20;
// let para= `my name is ${name} and i am ${age} years old`;
// console.log(para);

// 2. expression evaluation
// let a=20, b=15;
// let result=`the sum of ${a} and ${b} is ${a+b}`
// document.writeln(result)

// 3. multi-line String
// let para =`my name is usama shaikh 
// and i am 20 yrs old 
// i am from mumbai`
// console.log(para)




// how to compare two arrays 
// we use the length and every()
// heres teh example

// function arraysEqual(arr1, arr2) {
//   // Step 1: Check length
//   if (arr1.length !== arr2.length) {
//     return false;
//   }

//   // Step 2: Check every element
//   return arr1.every((value, index) => value === arr2[index]);
// }
// console.log(arraysEqual([1, 2, 3], [1, 2, 3])); // true
// console.log(arraysEqual([1, 2, 3], [1, 3, 2])); // false
// console.log(arraysEqual([1, 2, 3], [1, 2]));    // false


//  let num = 232;
document.writeln(Date());
