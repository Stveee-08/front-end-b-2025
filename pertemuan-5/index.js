//IIFE & Callback Function
// 1. IIFE (Immediately Inboked Funtion Expression)
//    self-executing anonymous Function
// (function (){
//     console.log ("Helllo World")
// })();
// //IIFE with parameter & return value
// (function (fullName){
//     console.log ("Helllo" + fullName)
// })("john");

//2. Callback Function
// function passed into another function as an argument
// function greetings(Callback){
//     Callback();
// }
// //callback function must be on anonymous function
// greetings(function (){
//     console.log("Hello Callback")
// });

//Callback with parameter & return value
function greetings(Callback){
    Callback("John");
}
//callback function must be on anonymous function
greetings(function (fullName){
    console.log("Hello Callback")
});

//Exercise 01
//Buatlah program menghitung BMI dimana menggunakan 
// 1. IIFE
// 2. Callback function
// yang memiliki parameter dan return value