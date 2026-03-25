function calculateScore(){

let income = parseFloat(document.getElementById("income").value) || 0;
let expenses = parseFloat(document.getElementById("expenses").value) || 0;
let savings = parseFloat(document.getElementById("savings").value) || 0;
let debt = parseFloat(document.getElementById("debt").value) || 0;
let investments = parseFloat(document.getElementById("investments").value) || 0;

let score = 50;
let suggestions = [];

if(savings >= expenses * 3){
score += 20;
}else{
suggestions.push("Build an emergency fund (at least 3x expenses)");
}

if(debt > income * 0.5){
score -= 20;
suggestions.push("Reduce high debt");
}

if(investments > 0){
score += 20;
}else{
suggestions.push("Start investing (SIP recommended)");
}

if(expenses < income){
score += 10;
}else{
score -= 10;
suggestions.push("Control your expenses");
}

score = Math.max(0, Math.min(100, score));

displayResult(score, suggestions);
}

function displayResult(score, suggestions){

let resultDiv = document.getElementById("result");

let output = `<h3>Score: ${score} / 100</h3>`;

if(suggestions.length > 0){
output += "<h4>Suggestions:</h4><ul>";
suggestions.forEach(s => {
output += `<li>${s}</li>`;
});
output += "</ul>";
}else{
output += "<p>Excellent financial health 🎉</p>";
}

resultDiv.innerHTML = output;
}
