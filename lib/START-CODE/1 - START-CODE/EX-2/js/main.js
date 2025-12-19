//
//  Bind buttons click event to actions
//
function bindEvents() {
  // TODO
  document.getElementById("minusButton").addEventListener("click", onMinus);
  document.getElementById("divideButton").addEventListener("click", onDivide);
  document.getElementById("averageButton").addEventListener("click", onAverage);
} 

//
//  Get first number from inputs
//
function getFirstNumber() {
  // TODO
  return parseFloat(document.getElementById("firstNumber").value) || 0;
}

//
//  Get last number from inputs
//
function getLastNumber() {
  // TODO
  return parseFloat(document.getElementById("lastNumber").value) || 0;
}

//
//  Handle minus action
//
function onMinus(e) {
  // TODO
  const result = getFirstNumber() - getLastNumber();
  showResult(result);
}

//
//  Handle divide action
//
function onDivide(e) {
  // TODO
const result = getFirstNumber() / getLastNumber();
showResult(result);
}

//
//  Handle onAverage action
//
function onAverage(e) {
  // TODO\
  const result = ((getFirstNumber() * getLastNumber())) / 2;
  showResult(result);
}

//
// Show a number on the result H1
//
function showResult(value) {
  // TODO
  preventDefault();
  document.getElementById("result").textContent = value;
}

//
// Start program
//
bindEvents();
