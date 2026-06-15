let historyLog = [];
function calcLift(){

let rho =
parseFloat(document.getElementById("rho").value);

let velocity =
parseFloat(document.getElementById("velocity").value);

let area =
parseFloat(document.getElementById("area").value);

let cl =
parseFloat(document.getElementById("cl").value);

let lift =
0.5 * rho * velocity * velocity * area * cl;

document.getElementById("liftResult").innerHTML =
"<h2>Lift Force = " +
lift.toFixed(2) +
" N</h2>";
addToHistory("Lift Force = " + lift.toFixed(2) + " N");
addToHistory(
"Lift Force = " +
lift.toFixed(2) +
" N"
);

}

function calcDrag(){

let rho =
parseFloat(document.getElementById("dragRho").value);

let velocity =
parseFloat(document.getElementById("dragVelocity").value);

let area =
parseFloat(document.getElementById("dragArea").value);

let cd =
parseFloat(document.getElementById("dragCd").value);

let drag =
0.5 * rho * velocity * velocity * area * cd;

document.getElementById("dragResult").innerHTML =
"<h2>Drag Force = " +
drag.toFixed(2) +
" N</h2>";
addToHistory("Drag Force = " + drag.toFixed(2) + " N");
addToHistory(
"Drag Force = " +
drag.toFixed(2) +
" N"
);

}


function calcMach(){

let speed =
parseFloat(document.getElementById("machSpeed").value);

let sound =
parseFloat(document.getElementById("machSound").value);

let mach = speed / sound;

let regime = "";

if(mach < 0.8)
    regime = "Subsonic";
else if(mach < 1.2)
    regime = "Transonic";
else if(mach < 5)
    regime = "Supersonic";
else
    regime = "Hypersonic";

document.getElementById("machResult").innerHTML =
"<h2>Mach " +
mach.toFixed(2) +
"</h2><p>" +
regime +
"</p>";
addToHistory("Mach Number = " + mach.toFixed(2));
addToHistory(
"Mach Number = " +
mach.toFixed(2)
);

}

function calcStall(){

let W =
parseFloat(document.getElementById("stallWeight").value);

let rho =
parseFloat(document.getElementById("stallRho").value);

let S =
parseFloat(document.getElementById("stallArea").value);

let CL =
parseFloat(document.getElementById("stallCL").value);

let Vs =
Math.sqrt((2 * W) / (rho * S * CL));

document.getElementById("stallResult").innerHTML =
"<h2>Stall Speed = " +
Vs.toFixed(2) +
" m/s</h2>";
addToHistory("Stall Speed = " + stall.toFixed(2));
addToHistory(
"Stall Speed = " +
stall.toFixed(2)
);

}
function calcCoG(){

let w1 = parseFloat(document.getElementById("w1").value);
let a1 = parseFloat(document.getElementById("a1").value);

let w2 = parseFloat(document.getElementById("w2").value);
let a2 = parseFloat(document.getElementById("a2").value);

let w3 = parseFloat(document.getElementById("w3").value);
let a3 = parseFloat(document.getElementById("a3").value);

let totalWeight =
w1 + w2 + w3;

let totalMoment =
(w1*a1) + (w2*a2) + (w3*a3);

let cog =
totalMoment / totalWeight;

document.getElementById("cogResult").innerHTML =
"<h2>Center of Gravity = " +
cog.toFixed(3) +
" m</h2>";
addToHistory("Center of Gravity = " + cog.toFixed(2));
addToHistory(
"Center of Gravity = " +
cog.toFixed(2)
);

}

function calcRange(){

let LD =
parseFloat(document.getElementById("ld").value);

let V =
parseFloat(document.getElementById("speed").value);

let SFC =
parseFloat(document.getElementById("sfc").value);

let W0 =
parseFloat(document.getElementById("w0").value);

let W1 =
parseFloat(document.getElementById("w1").value);

let range =
LD * (V / (SFC * 9.81)) *
Math.log(W0 / W1);

let km =
range / 1000;

document.getElementById("rangeResult").innerHTML =
"<h2>Range = " +
km.toFixed(0) +
" km</h2>";
addToHistory("Aircraft Range = " + range.toFixed(2));
addToHistory(
"Aircraft Range = " +
range.toFixed(2)
);

}

function searchAircraft(){

let input =
document.getElementById("searchAircraft")
.value.toUpperCase();

let cards =
document.getElementsByClassName("aircraft-card");

for(let i=0;i<cards.length;i++){

let txt =
cards[i].textContent;

if(txt.toUpperCase().indexOf(input)>-1){
cards[i].style.display="";
}
else{
cards[i].style.display="none";
}

}

}

function runSimulation(){

let speed =
parseFloat(document.getElementById("simSpeed").value);

let time =
parseFloat(document.getElementById("simTime").value);

let fuel =
parseFloat(document.getElementById("simFuel").value);

if(isNaN(speed) || isNaN(time) || isNaN(fuel)){

document.getElementById("simResult").innerHTML =
"<h3>Please enter all values</h3>";

return;
}

let distance = speed * time;

let fuelUsed = fuel * time;

document.getElementById("simResult").innerHTML =

"<h3>✈ Flight Simulation Complete</h3>" +

"<p><b>Distance Travelled:</b> "
+ distance + " km</p>" +

"<p><b>Fuel Used:</b> "
+ fuelUsed + " kg</p>" +

"<p><b>Flight Time:</b> "
+ time + " hours</p>";
}

function toggleTheme(){

document.body.classList.toggle("light-mode");

}

function clearHistory(){

let resultBoxes =
document.querySelectorAll(".result");

resultBoxes.forEach(box=>{
box.innerHTML="";
});

document.getElementById("settingsOutput").innerHTML=
"History Cleared";

}

function showInfo(){

document.getElementById("settingsOutput").innerHTML=

"<h3>AERO-CALC v1.0</h3>" +

"<p>Aeronautical Computation System</p>" +

"<p>Developer: Student Project</p>" +

"<p>Modules: Aerodynamics, Flight Performance, Navigation, Aircraft Database and Simulation</p>";

}

function generateReport(){

let report =

"========== AERO-CALC REPORT ==========\n\n" +

"Lift Force Calculator\n" +
document.getElementById("liftResult").innerText +
"\n\n" +

"Drag Force Calculator\n" +
document.getElementById("dragResult").innerText +
"\n\n" +

"Center of Gravity Calculator\n" +
document.getElementById("cogResult").innerText +
"\n\n" +

"Mach Number Calculator\n" +
document.getElementById("machResult").innerText +
"\n\n" +

"Stall Speed Calculator\n" +
document.getElementById("stallResult").innerText +
"\n\n" +

"Range Calculator\n" +
document.getElementById("rangeResult").innerText +
"\n\n" +

"=====================================";

let reportBox =
document.getElementById("reportArea");

reportBox.style.display = "block";

reportBox.value = report;
}

function downloadReport(){

let text =
document.getElementById("reportArea").value;

let blob =
new Blob([text], {type:"text/plain"});

let a =
document.createElement("a");

a.href =
URL.createObjectURL(blob);

a.download =
"AERO_CALC_Report.txt";

a.click();

}

function startVoice(){

const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;

if(!SpeechRecognition){

alert("Voice Recognition Not Supported");

return;
}

const recognition =
new SpeechRecognition();

recognition.lang = "en-US";

recognition.start();

recognition.onresult = function(event){

let command =
event.results[0][0].transcript
.toLowerCase();

document.getElementById("voiceOutput")
.innerHTML =
"Command: " + command;

if(command.includes("lift")){

document.getElementById("voiceOutput")
.innerHTML +=
"<br>Opening Lift Calculator";

}

else if(command.includes("drag")){

document.getElementById("voiceOutput")
.innerHTML +=
"<br>Opening Drag Calculator";

}

else if(command.includes("mach")){

document.getElementById("voiceOutput")
.innerHTML +=
"<br>Opening Mach Calculator";

}

else if(command.includes("stall")){

document.getElementById("voiceOutput")
.innerHTML +=
"<br>Opening Stall Calculator";

}

else if(command.includes("aircraft")){

window.location.href =
"aircraft.html";

}

else{

document.getElementById("voiceOutput")
.innerHTML +=
"<br>Unknown Command";

}

};

}

function drawLiftChart(){

new Chart(
document.getElementById("liftChart"),
{
type:"line",

data:{
labels:[50,100,150,200,250,300],

datasets:[{
label:"Lift Force",

data:[100,400,900,1600,2500,3600],

borderWidth:3,
fill:false
}]
},

options:{
responsive:true
}

});
}

function drawDragChart(){

new Chart(
document.getElementById("dragChart"),
{
type:"bar",

data:{
labels:[50,100,150,200,250,300],

datasets:[{
label:"Drag Force",

data:[20,80,180,320,500,720],

borderWidth:2
}]
},

options:{
responsive:true
}

});
}

let fuelChartInstance = null;

function drawFuelChart(){
  const ctx = document.getElementById("fuelChart").getContext("2d");

  const flightTimes = [1, 2, 3, 4, 5, 6, 7, 8];
  const fuelRate = 2500; // kg/hr, change as needed
  const fuelConsumed = flightTimes.map(t => fuelRate * t);

  if(fuelChartInstance) fuelChartInstance.destroy();

  fuelChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: flightTimes.map(t => t + " hr"),
      datasets: [{
        label: "Fuel Consumed (kg)",
        data: fuelConsumed,
        borderColor: "#00c8ff",
        backgroundColor: "rgba(0,200,255,0.15)",
        tension: 0.3,
        fill: true,
        pointBackgroundColor: "#00ff9d"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#dce8f0" } },
        title: { display: true, text: "Fuel Consumption vs Flight Time", color: "#dce8f0" }
      },
      scales: {
        x: { title: { display: true, text: "Flight Time", color: "#6c8898" }, ticks: { color: "#6c8898" }, grid: { color: "#173a57" } },
        y: { title: { display: true, text: "Fuel (kg)", color: "#6c8898" }, ticks: { color: "#6c8898" }, grid: { color: "#173a57" } }
      }
    }
  });
}

function drawMachChart(){

new Chart(
document.getElementById("machChart"),
{
type:"line",

data:{
labels:[
"Mach 0.5",
"Mach 1",
"Mach 1.5",
"Mach 2",
"Mach 3"
],

datasets:[{
label:"Speed (km/h)",

data:[
617,
1235,
1852,
2470,
3705
],

borderWidth:3
}]
},

options:{
responsive:true
}

});
}function drawAltitudeChart(){

new Chart(
document.getElementById("altitudeChart"),
{
type:"line",

data:{
labels:[
"Takeoff",
"5 min",
"10 min",
"15 min",
"20 min",
"25 min"
],

datasets:[{
label:"Altitude (m)",

data:[
0,
3000,
7000,
10000,
12000,
12000
],

borderWidth:3
}]
},

options:{
responsive:true
}

});
}

function drawRangeChart(){

new Chart(
document.getElementById("rangeChart"),
{
type:"bar",

data:{
labels:[
"Cessna 172",
"F-16",
"B737",
"A380",
"B787"
],

datasets:[{
label:"Range (km)",

data:[
1289,
4220,
6570,
15200,
14140
],

borderWidth:2
}]
},

options:{
responsive:true
}

});
}


function convertUnits(){

let value =
parseFloat(
document.getElementById("converterValue").value
);

let type =
document.getElementById("converterType").value;

let result = 0;

if(type=="kmToNm")
result = value * 0.539957;

else if(type=="nmToKm")
result = value * 1.852;

else if(type=="mToFt")
result = value * 3.28084;

else if(type=="ftToM")
result = value * 0.3048;

else if(type=="kgToLb")
result = value * 2.20462;

else if(type=="lbToKg")
result = value * 0.453592;

else if(type=="kmhToKnots")
result = value * 0.539957;

else if(type=="knotsToKmh")
result = value * 1.852;

document.getElementById("converterResult")
.innerHTML =
"<h3>Converted Value: " +
result.toFixed(2) +
"</h3>";

}

function saveNotes(){

let notes =
document.getElementById("notesBox").value;

localStorage.setItem(
"aeroNotes",
notes
);

document.getElementById("notesStatus")
.innerHTML =
"✅ Notes Saved";

}

function loadNotes(){

let notes =
localStorage.getItem(
"aeroNotes"
);

document.getElementById("notesBox")
.value = notes || "";

document.getElementById("notesStatus")
.innerHTML =
"📂 Notes Loaded";

}

function clearNotes(){

localStorage.removeItem(
"aeroNotes"
);

document.getElementById("notesBox")
.value = "";

document.getElementById("notesStatus")
.innerHTML =
"🗑 Notes Cleared";

}

function compareAircraft(){

const aircraftData = {

"Boeing 747":{
speed:"933 km/h",
range:"13800 km",
capacity:"660"
},

"Airbus A380":{
speed:"1020 km/h",
range:"15200 km",
capacity:"853"
},

"Boeing 787":{
speed:"903 km/h",
range:"14140 km",
capacity:"330"
},

"F-16 Fighting Falcon":{
speed:"2410 km/h",
range:"4220 km",
capacity:"1"
},

"Cessna 172":{
speed:"302 km/h",
range:"1289 km",
capacity:"4"
}

};

let a1 =
document.getElementById("aircraft1").value;

let a2 =
document.getElementById("aircraft2").value;

let d1 = aircraftData[a1];
let d2 = aircraftData[a2];

document.getElementById("comparisonResult").innerHTML =

"<h3>Comparison Result</h3>" +

"<table border='1' width='100%'>" +

"<tr><th>Property</th><th>" + a1 +
"</th><th>" + a2 + "</th></tr>" +

"<tr><td>Speed</td><td>" +
d1.speed +
"</td><td>" +
d2.speed +
"</td></tr>" +

"<tr><td>Range</td><td>" +
d1.range +
"</td><td>" +
d2.range +
"</td></tr>" +

"<tr><td>Capacity</td><td>" +
d1.capacity +
"</td><td>" +
d2.capacity +
"</td></tr>" +

"</table>";

}

function calculateAtmosphere(){

let altitude =
parseFloat(
document.getElementById("altitudeInput").value
);

if(isNaN(altitude)){

document.getElementById("weatherResult")
.innerHTML =
"Enter Altitude";

return;
}

let temperature =
15 - (0.0065 * altitude);

let pressure =
101325 *
Math.pow(
(1 - 0.0065 * altitude / 288.15),
5.255
);

let density =
1.225 *
Math.pow(
(1 - 0.0065 * altitude / 288.15),
4.256
);

document.getElementById("weatherResult")
.innerHTML =

"<h3>Atmospheric Conditions</h3>" +

"<p><b>Temperature:</b> " +
temperature.toFixed(2) +
" °C</p>" +

"<p><b>Pressure:</b> " +
pressure.toFixed(0) +
" Pa</p>" +

"<p><b>Air Density:</b> " +
density.toFixed(3) +
" kg/m³</p>";

}

function calculateNavigation(){

let distance =
parseFloat(
document.getElementById("navDistance").value
);

let speed =
parseFloat(
document.getElementById("navSpeed").value
);

if(isNaN(distance)||isNaN(speed)){

document.getElementById("navResult")
.innerHTML =
"Please enter valid values";

return;
}

let time =
distance / speed;

document.getElementById("navResult")
.innerHTML =

"<h3>Flight Planning Result</h3>" +

"<p><b>Distance:</b> " +
distance +
" km</p>" +

"<p><b>Speed:</b> " +
speed +
" km/h</p>" +

"<p><b>Estimated Flight Time:</b> " +
time.toFixed(2) +
" hours</p>";
}

function addToHistory(text){

historyLog.push(text);

}

function showHistory(){

let output = "<h3>Calculation History</h3>";

if(historyLog.length===0){

output += "<p>No calculations yet.</p>";

}

else{

for(let i=0;i<historyLog.length;i++){

output +=
"<p>" +
(i+1) +
". " +
historyLog[i] +
"</p>";

}

}

document.getElementById("historyOutput")
.innerHTML = output;

}

function clearHistoryLog(){

historyLog = [];

document.getElementById("historyOutput")
.innerHTML =
"History Cleared";

}

function calculateNavigation(){
  const distance = parseFloat(document.getElementById("navDistance").value);
  const speed = parseFloat(document.getElementById("navSpeed").value);
  const fuelRate = parseFloat(document.getElementById("navFuelRate").value);
  const resultBox = document.getElementById("navResult");

  if(isNaN(distance) || isNaN(speed) || speed <= 0){
    resultBox.innerHTML = "Please enter valid distance and speed values.";
    return;
  }

  const timeHours = distance / speed;
  const hours = Math.floor(timeHours);
  const minutes = Math.round((timeHours - hours) * 60);

  let output = "Distance: " + distance + " km<br>";
  output += "Speed: " + speed + " km/h<br>";
  output += "Estimated Time Enroute: " + hours + " hr " + minutes + " min<br>";

  if(!isNaN(fuelRate) && fuelRate > 0){
    const fuelNeeded = fuelRate * timeHours;
    output += "Estimated Fuel Required: " + fuelNeeded.toFixed(1) + " kg";
  }

  resultBox.innerHTML = output;
}

function clearNavigation(){
  document.getElementById("navDistance").value = "";
  document.getElementById("navSpeed").value = "";
  document.getElementById("navFuelRate").value = "";
  document.getElementById("navResult").innerHTML = "Enter distance and speed, then calculate.";
}

function calculateAtmosphere(){
  const altitude = parseFloat(document.getElementById("altitudeInput").value);
  const resultBox = document.getElementById("weatherResult");

  if(isNaN(altitude) || altitude < 0){
    resultBox.innerHTML = "Please enter a valid altitude (0 or greater).";
    return;
  }

  const T0 = 288.15, P0 = 101325, rho0 = 1.225, L = 0.0065, R = 287.05, g = 9.80665;
  let temperatureK, pressure, density;

  if(altitude <= 11000){
    temperatureK = T0 - (L * altitude);
    pressure = P0 * Math.pow((temperatureK / T0), (g / (R * L)));
    density = pressure / (R * temperatureK);
  } else {
    const T11 = T0 - (L * 11000);
    const P11 = P0 * Math.pow((T11 / T0), (g / (R * L)));
    temperatureK = T11;
    pressure = P11 * Math.exp((-g * (altitude - 11000)) / (R * T11));
    density = pressure / (R * temperatureK);
  }

  const temperatureC = temperatureK - 273.15;

  let output = "Altitude: " + altitude + " m<br>";
  output += "Temperature: " + temperatureC.toFixed(2) + " °C (" + temperatureK.toFixed(2) + " K)<br>";
  output += "Pressure: " + pressure.toFixed(1) + " Pa<br>";
  output += "Density: " + density.toFixed(4) + " kg/m³";

  resultBox.innerHTML = output;
}

function clearAtmosphere(){
  document.getElementById("altitudeInput").value = "";
  document.getElementById("weatherResult").innerHTML = "Enter an altitude to see atmospheric conditions.";
}

function calculateRange(){
  const c = parseFloat(document.getElementById("rangeSFC").value);
  const LD = parseFloat(document.getElementById("rangeLD").value);
  const V = parseFloat(document.getElementById("rangeVelocity").value);
  const W0 = parseFloat(document.getElementById("rangeW0").value);
  const W1 = parseFloat(document.getElementById("rangeW1").value);
  const resultBox = document.getElementById("rangeResult");

  if(isNaN(c) || isNaN(LD) || isNaN(V) || isNaN(W0) || isNaN(W1) || c <= 0 || W1 <= 0 || W0 <= W1){
    resultBox.innerHTML = "Please enter valid values. W0 must be greater than W1.";
    return;
  }

  const rangeMeters = (V / c) * LD * Math.log(W0 / W1);
  const rangeKm = rangeMeters / 1000;

  resultBox.innerHTML = "Estimated Range: " + rangeKm.toFixed(1) + " km";
}

function clearRange(){
  ["rangeSFC","rangeLD","rangeVelocity","rangeW0","rangeW1"].forEach(id => document.getElementById(id).value = "");
  document.getElementById("rangeResult").innerHTML = "Enter the parameters above to estimate range.";
}

function runSimulation(){
  const speed = parseFloat(document.getElementById("simSpeed").value);
  const time = parseFloat(document.getElementById("simTime").value);
  const fuelRate = parseFloat(document.getElementById("simFuel").value);
  const resultBox = document.getElementById("simResult");

  if(isNaN(speed) || isNaN(time) || isNaN(fuelRate) || speed <= 0 || time <= 0 || fuelRate <= 0){
    resultBox.innerHTML = "Please enter valid positive values for all fields.";
    return;
  }

  const distance = speed * time;
  const totalFuel = fuelRate * time;

  resultBox.innerHTML = "Distance Covered: " + distance.toFixed(1) + " km<br>Total Fuel Burned: " + totalFuel.toFixed(1) + " kg";
}

function clearSimulation(){
  document.getElementById("simSpeed").value = "";
  document.getElementById("simTime").value = "";
  document.getElementById("simFuel").value = "";
  document.getElementById("simResult").innerHTML = "Enter aircraft parameters and start the simulation.";
}


const aeroKnowledge = {
function askAeroAI(){

let question =
document.getElementById("aiQuestion")
.value.toLowerCase();

let answer = "";

if(question.includes("lift")){

answer =
"Lift is the aerodynamic force that acts upward and opposes weight. It is generated by pressure differences across the wing.";

}

else if(question.includes("drag")){

answer =
"Drag is the aerodynamic resistance acting opposite to the direction of motion.";

}

else if(question.includes("mach")){

answer =
"Mach Number is the ratio of aircraft speed to the local speed of sound.";

}

else if(question.includes("stall")){

answer =
"A stall occurs when the wing exceeds its critical angle of attack causing loss of lift.";

}

else if(question.includes("range")){

answer =
"Aircraft range is the maximum distance an aircraft can travel with available fuel.";

}

else if(question.includes("boeing 747")){

answer =
"Boeing 747 is a long-range wide-body airliner capable of carrying over 600 passengers.";

}

else if(question.includes("airbus a380")){

answer =
"Airbus A380 is the world's largest passenger airliner with a capacity of over 800 passengers.";

}

else{

answer =
"Knowledge base does not contain this topic yet. Future versions will connect to OpenAI/Gemini APIs.";

}

document.getElementById("aiAnswer")
.innerHTML =

"<h3>AI Response</h3>" +
"<p>" + answer + "</p>";

}


  "lift": "Lift is the upward force generated mainly by the wings. Lift = 0.5 × air density × velocity² × wing area × lift coefficient.",
  "drag": "Drag is the aerodynamic force opposing motion. Drag = 0.5 × air density × velocity² × reference area × drag coefficient.",
  "thrust": "Thrust is the forward force from the engines, needed to overcome drag.",
  "mach number": "Mach number is the ratio of speed to the local speed of sound. Mach 1 = speed of sound.",
  "stall": "A stall occurs when angle of attack exceeds the critical angle, causing sudden loss of lift.",
  "stall speed": "Stall speed is the minimum speed to maintain level flight without stalling.",
  "center of gravity": "CG is the point where total aircraft weight acts; correct CG position is essential for stability.",
  "angle of attack": "Angle between the wing chord line and relative airflow direction.",
  "aspect ratio": "Ratio of wingspan² to wing area; higher aspect ratio = better aerodynamic efficiency.",
  "range": "Maximum distance an aircraft can fly without refueling, often via the Breguet Range Equation.",
  "ceiling": "Service ceiling is the altitude where climb rate drops to ~100 ft/min.",
  "load factor": "Ratio of lift to weight, expressed in 'g'."
};

function askAeroAI(){
  const question = document.getElementById("aiQuestion").value.toLowerCase().trim();
  const resultBox = document.getElementById("aiAnswer");

  if(question === ""){
    resultBox.innerHTML = "Please type a question first.";
    return;
  }

  let answer = null;
  for(const key in aeroKnowledge){
    if(question.includes(key)){
      answer = aeroKnowledge[key];
      break;
    }
  }

  resultBox.innerHTML = answer || "No entry found. Try: lift, drag, thrust, mach number, stall speed, center of gravity, angle of attack, aspect ratio, range, ceiling, load factor.";
}

function clearAI(){
  document.getElementById("aiQuestion").value = "";
  document.getElementById("aiAnswer").innerHTML = "Ask a question to get a response.";
}

function toggleTheme(){
  document.body.classList.toggle("light-theme");
  document.getElementById("themeStatus").innerHTML =
    document.body.classList.contains("light-theme") ? "Current theme: Light" : "Current theme: Dark (default)";
}

function clearHistory(){
  localStorage.removeItem("aerocalc_history");
  document.getElementById("settingsOutput").innerHTML = "Saved calculation results have been cleared.";
}

function clearAllNotes(){
  localStorage.removeItem("aerocalc_notes");
  document.getElementById("settingsOutput").innerHTML = "Saved engineering notes have been cleared.";
}

function showInfo(){
  document.getElementById("infoOutput").innerHTML =
    "AERO-CALC v1.0 — Aeronautical Computation System<br>12 Modules, 50+ Calculators<br>Offline capable, Android compatible";
}

console.log("AeroClassi Loaded");

// future AI assistant hook
function askAI(question){
  return "AI is processing: " + question;
}

