//JavaScript Variable & Operators
//1. JavaScript Variable 

// let fullName = "John Doe" // camel case
// let full_name = "John Doe"// snake case
// let FullName = "John Doe"// Pascal case

// console.log(fullName)

// //Tipe-tipe data
// const gender = "male" // String
// let age = 30 // Number Integer
// let weight = 90.6 // Number float
// let isMarried = false //Boolean
// let grade = null //Null
// let address //undefined

// console.log(gender, age, weight, isMarried, grade, address)

//2. JavaScript Operator
//a. Aritmetic Operator (+, -, *, /, %, **)
// let bill1 = 20
// let bill2 = 5
// console.log(bill1 + bill2) //25
// console.log(bill1 - bill2) //15
// console.log(bill1 * bill2) //100
// console.log(bill1 / bill2) //4
// console.log(bill1 % bill2) //0
// console.log(bill1 ** bill2) //320000

//Mini exercise
//Buatlah program untuk menghitung luas lingkaran
//dimana r/jari-jari anda tentukan sendiri
//dan menampilkan hasilnya
// const PHI = 3.14
// let r= 5
// let luas= PHI * (r * r)
// console.log(luas)

//b. Assigment Operator (=, +=, -=, *=, /=)
// let bilangan = 5
// bilangan = bilangan +10
// bilangan += 5
// console.log (bilangan)

//c. String Operator (+) Concatination
// let firstName = "John"
// let lastName = "Doe"
// let fullName = firstName + " " + lastName
// console.log(fullName)

//d. Relational Operator (==, ===, >, <, >=, <=, !=)
// let bill1 = 10
// let bill2 = 20
// let bill3 = "10"

// console.log(bill1==bill3) // true
// console.log(bill1===bill3) // false
// console.log(bill1 > bill2) //false
// console.log(bill1 < bill2) //true

// //e Logical Operator (&&, ||,!)
// console.log(false && true) // true
// console.log(true && false) // false

// //f. Ternary Operator (?,:)
// let age = 17
// let isElligible = age >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
// console.log (isElligible)

//mini exercise
//Buatlah progran yg menghitung BMI (Body mass Index)
//Rumus BMI = berat (kg) / (tinggi (m) * tinggi (m))
//tampilkan hasilnya jika
//BMI > 25 -> "BMI anda adalah ___, Kategori kelebihan berat badan"
//BMI < 25 -> "BMI anda adalah ___, Kategori berat badan normal"

// let berat = 80
// let tinggi = 1.82
// let bmi = berat / (tinggi * tinggi)
// let hasil = bmi 25 ? "BMI anda adalah" + bmi + , "Kategori kelebihan berat badan"
