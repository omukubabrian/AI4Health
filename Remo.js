document.addEventListener("DOMContentLoaded", function(){

let reports = [];
let totalChecks = 0;
let totalAlerts = 0;
let symptomLog = [];

// NAVIGATION
window.showPage = function(id){
document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active");
});
document.getElementById(id).classList.add("active");
};

// VOICE
window.startRecording = function(){
if(!('webkitSpeechRecognition' in window)){
alert("Voice not supported in this browser");
return;
}

let rec = new webkitSpeechRecognition();

rec.onresult = function(e){
document.getElementById("voice").innerText = e.results[0][0].transcript;
};

rec.start();
};

// FORM
document.getElementById("form").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let symptoms = document.getElementById("symptoms").value.toLowerCase();
let voice = document.getElementById("voice").innerText.toLowerCase();

let combined = symptoms + " " + voice;

let result = analyze(combined);

display(result);
saveReport(name, result);
sendAlert();
detectOutbreak(combined);

});

// AI LOGIC
function analyze(text){
let condition = "General illness";
let severity = "low";

if(text.includes("fever") && text.includes("headache")){
condition = "Malaria / Flu";
severity = "medium";
}

if(text.includes("chest pain") || text.includes("breathing")){
condition = "Critical Condition";
severity = "high";
}

return {condition, severity};
}

// DISPLAY
function display(data){
document.getElementById("result").innerHTML =
`Condition: ${data.condition}<br>
Severity: <span class="${data.severity}">${data.severity}</span>`;
}

// SAVE REPORT
function saveReport(name, data){
reports.push({name, ...data});

let table = document.getElementById("historyTable");
table.innerHTML = "";

reports.forEach(r=>{
table.innerHTML += `
<tr>
<td>${r.name}</td>
<td>${r.condition}</td>
<td class="${r.severity}">${r.severity}</td>
</tr>`;
});

totalChecks++;
document.getElementById("totalChecks").innerText = totalChecks;
}

// ALERT
function sendAlert(){
totalAlerts++;
document.getElementById("totalAlerts").innerText = totalAlerts;
}

// OUTBREAK
function detectOutbreak(symptoms){
symptomLog.push(symptoms);

let count = symptomLog.filter(s=>s.includes("fever")).length;

if(count >= 3){
alert("⚠️ Possible outbreak detected!");
}
}

// SETTINGS
window.saveSettings = function(){
let theme = document.getElementById("theme").value;

if(theme === "light"){
document.body.style.background = "#ffffff";
document.body.style.color = "#000";
}else{
document.body.style.background = "#0f172a";
document.body.style.color = "#fff";
}

alert("Settings saved!");
};

});