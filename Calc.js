document.addEventListener("DOMContentLoaded", () => {
  const sciButton = document.getElementById("showsci");
  const sciSection = document.querySelector(".calcsci");

  sciSection.style.display = "none";

  sciButton.addEventListener("click", () => {
    if (sciSection.style.display === "none") {
      sciSection.style.display = "block"; // show scientific calculator
      sciButton.textContent = "Basic"; // change text
    } else {
      sciSection.style.display = "none"; // hide scientific calculator
      sciButton.textContent = "Sci"; // revert text
    }
  });
});


let firstpart = "";
let operator = "";
let lastpart = "";
let display = "";
let answer = "";
const answerdisplay = document.getElementById("subdisplay");

function calculate(a, b){
    if (b === "" || a === ""){

    }
    else{

        if(operator === "+"){
        answer = parseFloat(a) + parseFloat(b);
        answerdisplay.textContent = answer;
    }
    else if(operator === "-"){
        answer = parseFloat(a) - parseFloat(b);
        answerdisplay.textContent = answer;
    }
    else if(operator === "x"){
        answer = parseFloat(a) * parseFloat(b);
        answerdisplay.textContent = answer;
    }
    else if(operator === "÷"){
        if(parseFloat(b) == 0){
            answer = "Error";
            answerdisplay.textContent = answer;
        }
        else{
            answer = parseFloat(a) / parseFloat(b);
            answerdisplay.textContent = answer;
        }

    }

        firstpart = "";
        operator = "";
        lastpart = "";

    }

    if (operator === "%" && a !== ""){
        answer = parseFloat(a) / 100;
        answerdisplay.textContent = answer;

        firstpart = "";
        operator = "";
        lastpart = "";
    }
}

function clickednumber(numb){

    if (operator === "") {
        firstpart = firstpart + numb;
    } else {
        lastpart = lastpart + numb;
    }

    display = firstpart + " " + operator + " " + lastpart;
    display_area.textContent = display;
    answer = ""

}

function simpleoperator(sym){

    if(firstpart !== "" && operator !== "" && lastpart !== ""){
            calculate(firstpart, lastpart);
        }

    if ((operator === "") && (firstpart !== "" || answer !== "")) {
        operator = sym

        if(answer === ""){

    }
        else{
            firstpart = answer;
    }

        display = firstpart + " " + operator + " " + lastpart;
        display_area.textContent = display;
        answer = ""
    } 
}


const DEG_TO_RAD = Math.PI / 180;

function normalizeRad(x) {
  const TWO_PI = 2 * Math.PI;
  x = x % TWO_PI;
  if (x <= -Math.PI) x += TWO_PI;
  if (x > Math.PI) x -= TWO_PI;
  return x;
}



function sinTaylorRad(x, terms = 10) {
  x = normalizeRad(x);
  let term = x;
  let sum = term;
  for (let k = 0; k < terms; k++) {
    const denom = (2 * k + 2) * (2 * k + 3);
    term *= - (x * x) / denom;
    sum += term;
  }
  return sum;
}

function sinTaylorDeg(deg, terms = 10) {
  return sinTaylorRad(deg * DEG_TO_RAD, terms);
}

// Cosine
function cosTaylorRad(x, terms = 10) {
  x = normalizeRad(x);
  let term = 1;
  let sum = term;
  for (let k = 0; k < terms; k++) {
    const denom = (2 * k + 1) * (2 * k + 2);
    term *= - (x * x) / denom;
    sum += term;
  }
  return sum;
}

function cosTaylorDeg(deg, terms = 10) {
  return cosTaylorRad(deg * DEG_TO_RAD, terms);
}

function tanTaylorDeg(deg, terms = 12) {
  const rad = deg * DEG_TO_RAD;
  const s = sinTaylorRad(rad, terms);
  const c = cosTaylorRad(rad, terms);
  if (Math.abs(c) < 1e-15) return (s >= 0) ? Infinity : -Infinity;
  return s / c;
}

function lnTaylor(x, terms = 20) {
  if (x <= 0) return NaN;
  let y = (x - 1) / (x + 1);
  let y2 = y * y;
  let sum = 0;
  for (let n = 0; n < terms; n++) {
    sum += (1 / (2 * n + 1)) * Math.pow(y, 2 * n + 1);
  }
  return 2 * sum;
}


function log10Taylor(x, terms = 20) {
  return lnTaylor(x, terms) / lnTaylor(10, terms);
}


function sqrtApprox(x, iterations = 15) {
  if (x < 0) return NaN;
  let guess = x / 2 || 1;
  for (let i = 0; i < iterations; i++) {
    guess = 0.5 * (guess + x / guess);
  }
  return guess;
}


function SciOperations(a, sciopp){
  if (a === "" || operator !== "") return;

  const z = parseFloat(a);

  if(sciopp == "sin"){
      answer = sinTaylorDeg(z);
  }
  else if(sciopp == "cos"){
      answer = cosTaylorDeg(z);
  }
  else if(sciopp == "tan"){
      answer = tanTaylorDeg(z);
  }
  else if(sciopp == "log"){
      answer = log10Taylor(z);
  }
  else if(sciopp == "ln"){
      answer = lnTaylor(z);
  }
  else if(sciopp == "sqrt"){
      answer = sqrtApprox(z);
  }

    answerdisplay.textContent = isNaN(answer) ? "Error" : answer;
    firstpart = "";
    operator = "";
    lastpart = "";
}


/* ---------- Button Wiring ---------- */

const oneButton = document.getElementById("one");
const twoButton = document.getElementById("two");
const threeButton = document.getElementById("three");
const addButton = document.getElementById("add");
const fourButton = document.getElementById("four");
const fiveButton = document.getElementById("five");
const sixButton = document.getElementById("6");
const sevenButton = document.getElementById("seven");
const eightButton = document.getElementById("eight");
const nineButton = document.getElementById("nine");
const zeroButton = document.getElementById("zero");
const clearButton = document.getElementById("clear");
const display_area = document.getElementById("output");
const minusButton = document.getElementById("minus");
const multiplyButton = document.getElementById("multiply");
const divideButton = document.getElementById("divide");
const equalButton = document.getElementById("equals");
const percentButton = document.getElementById("percent");
const dotButton = document.getElementById("dot");
const sinButton = document.getElementById("sin");
const cosButton = document.getElementById("cos");
const tanButton = document.getElementById("tan");
const logButton = document.getElementById("log");
const lnButton = document.getElementById("ln");
const sqrtButton = document.getElementById("sqrt");


oneButton.addEventListener("click", () => { clickednumber("1"); });
twoButton.addEventListener("click", () => { clickednumber("2"); });
threeButton.addEventListener("click", () => { clickednumber("3"); });
fourButton.addEventListener("click", () => { clickednumber("4"); });
fiveButton.addEventListener("click", () => { clickednumber("5"); });
sixButton.addEventListener("click", () => { clickednumber("6"); });
sevenButton.addEventListener("click", () => { clickednumber("7"); });
eightButton.addEventListener("click", () => { clickednumber("8"); });
nineButton.addEventListener("click", () => { clickednumber("9"); });
zeroButton.addEventListener("click", () => { clickednumber("0"); });
dotButton.addEventListener("click", () => { clickednumber("."); });

clearButton.addEventListener("click", () => {
    display = "0";
    answer = "0";
    firstpart = "";
    lastpart = "";
    operator = "";
    display_area.textContent = display;
    answerdisplay.textContent = answer;
});
addButton.addEventListener("click", () => { simpleoperator("+") });
minusButton.addEventListener("click", () => { simpleoperator("-") });
multiplyButton.addEventListener("click", () => { simpleoperator("x") });
divideButton.addEventListener("click", () => { simpleoperator("÷") });
percentButton.addEventListener("click", ()  =>{
    if(operator === ""){
        simpleoperator("%");
        calculate(firstpart, lastpart);
    }
});
equalButton.addEventListener("click", () => { calculate(firstpart, lastpart) });

sinButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "sin"); });

cosButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "cos"); });

tanButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "tan"); });

logButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "log"); });
    
lnButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "ln"); });

sqrtButton.addEventListener("click", () => { 
    if(answer !== ""){
        firstpart = answer;
    };
    SciOperations(firstpart, "sqrt"); });