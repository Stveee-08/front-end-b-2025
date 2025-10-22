// Nama : Ratu, Steve Rivaldo

// 1.IIFE
(function(weight, height) {
    function calculateBMI(weight, height) {
        return weight / (height * height);
    }

    let bmi = calculateBMI(weight, height);
    console.log("BMI (IIFE):", bmi.toFixed(2));
})(80, 1.82);

// 2. Callback function
function calculateBMI(weight, height, callback) {
    let bmi = weight / (height * height);
    return callback(bmi);
}

function showBMI(bmi) {
    return `BMI (Callback): ${bmi.toFixed(2)}`;
}

let result = calculateBMI(80, 1.82, showBMI); // Berat 70 kg, tinggi 1.75 m
console.log(result);
