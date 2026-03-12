// 1️⃣ School Event Entry Check
// ask about wearing school ID and use case-insensitive comparison
let answer = prompt("Are you wearing your school ID? (yes/no)");
if (answer !== null) {
    answer = answer.toLowerCase();
}
if (answer === "yes") {
    document.getElementById("msg1").innerHTML = "Welcome to the event!";
} else {
    document.getElementById("msg1").innerHTML = "Please show your ID.";
}

// 2️⃣ Jeepney Fare Discount
// students or senior citizens get a discount
let student = prompt("Are you a student? (yes/no)");
let senior = prompt("Are you a senior citizen? (yes/no)");
if (student !== null) {
    student = student.toLowerCase();
}
if (senior !== null) {
    senior = senior.toLowerCase();
}
if (student === "yes" || senior === "yes") {
    document.getElementById("msg2").innerHTML = "You get a discounted fare.";
} else {
    document.getElementById("msg2").innerHTML = "You will pay the regular fare.";
}

// 3️⃣ Quiz Grade Evaluator
// evaluate score and display appropriate message
let scoreStr = prompt("Enter your quiz score (0–100):");
let score = Number(scoreStr);
let result;
if (isNaN(score) || score < 0 || score > 100) {
    result = "Invalid score";
} else if (score >= 90) {
    result = "Excellent";
} else if (score >= 75) {
    result = "Good job";
} else if (score >= 60) {
    result = "You passed";
} else {
    result = "You need to review";
}
document.getElementById("msg3").innerHTML = result;



