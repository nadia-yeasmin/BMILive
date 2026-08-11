const weight = document.getElementById("weight");
const height = document.getElementById("height");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");
const BMIBtn = document.getElementById("BMIBtn");
const averageBtn = document.getElementById("averageBtn");
const output = document.getElementById("output");


function calculateBMI(event){
    event.preventDefault();
    let BMI = Number(weight.value) / Number(height.value * height.value);
    output.innerHTML = "calculate:" + BMI.toFixed(2);
}
BMIBtn.addEventListener("click", calculateBMI);


function calculateAverage(event){
    event.preventDefault();
    let average = Number(num1.value)+ Number( num2.value) + Number (num3.value) / 3;
    output.innerHTML = "avg:" +average.toFixed(2);
}
averageBtn.addEventListener("click", calculateAverage);