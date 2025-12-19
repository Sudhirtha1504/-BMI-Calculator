function calculateBMI() {
    const height = document.getElementById("height").value;
    const weight = document.getElementById("weight").value;
    const resultBox = document.getElementById("resultBox");
    const bmiValue = document.getElementById("bmiValue");
    const bmiCategory = document.getElementById("bmiCategory");

    if (height === "" || weight === "" || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight");
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    let category = "";
    let className = "";

    if (bmi < 18.5) {
        category = "Underweight";
        className = "underweight";
    } else if (bmi < 25) {
        category = "Normal";
        className = "normal";
    } else {
        category = "Overweight";
        className = "overweight";
    }

    bmiValue.textContent = `BMI: ${bmi}`;
    bmiCategory.textContent = `Category: ${category}`;

    resultBox.className = `result ${className}`;
    resultBox.style.display = "block";
}

function resetForm() {
    document.getElementById("height").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("resultBox").style.display = "none";
}
