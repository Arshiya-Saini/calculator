let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;
const display=document.querySelector("#display");
const numberButtons=document.querySelectorAll(".number");
numberButtons.forEach(function(button){
    button.addEventListener("click", function(){

        if(display.textContent.trim()==="0" || shouldResetDisplay){
            display.textContent=button.dataset.number;
            shouldResetDisplay=false;

        }else{
            display.textContent=display.textContent+button.dataset.number;
        }
        currentInput=display.textContent;

    });
});

const operatorButtons=document.querySelectorAll(".operator");

operatorButtons.forEach(function(button){
    button.addEventListener("click", function(){
        previousInput=display.textContent;
        operator=button.dataset.operator;
        
        shouldResetDisplay=true;
    });
});


const equalsButton=document.querySelector("#equals");
equalsButton.addEventListener("click", function(){
    if(operator===null || shouldResetDisplay)
        return;

    
let result;
const prev=parseFloat(previousInput);
const current=parseFloat(currentInput);

if(operator === "+") result=prev+current;
if(operator === "-") result=prev-current;
if(operator === "*") result=prev*current;
if(operator === "/") result=prev/current;

display.textContent=result;
currentInput=result;
operator=null;
shouldResetDisplay=true;

});

const clearButton=document.querySelector("#clear");
clearButton.addEventListener("click", function(){
    currentInput="0";
    previousInput="";
    operator=null;
    shouldResetDisplay=false;
    display.textContent="0";
});


const deleteButton=document.querySelector("#delete");

deleteButton.addEventListener("click", function(){
    if(display.textContent.length===1){
        display.textContent="0";

    } else{
        display.textContent=display.textContent.slice(0, -1);

    }

    currentInput=display.textContent;
});





const decimalButton = document.querySelector("#decimal");

decimalButton.addEventListener("click", function () {
    if (!display.textContent.includes(".")) {
        display.textContent += ".";
        currentInput = display.textContent;
    }
});


const percentButton = document.querySelector("#percent");

percentButton.addEventListener("click", function () {
    const num = parseFloat(display.textContent);
    const result = num / 100;
    
    display.textContent = result;
    currentInput = result;
});