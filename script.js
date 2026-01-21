let currentInput ="";
let operator = "";
const inputBox = $(".input");
const numberButtons = $(".num");
const operatorButtons = $(".icon");
const clearButton = $(".c");
const deleteButton = $(".del");
const equalButton = $(".eql");
const dotButton = $(".dot");
const percentButton = $(".perc");
const bulb = $(".bulb")
//get a clicked button an display the text on the screen(input-box)
numberButtons.click(function(){
    let clickedButton = $(this).text();
    currentInput=  currentInput + clickedButton;
    inputBox.val(currentInput);
})
// get the clicked operator and display it on the screen alongside the inputed number(s)

operatorButtons.click(function(){
    let clickedOperator = $(this).data("val");
    operator = clickedOperator;
    currentInput = currentInput + clickedOperator
inputBox.val(currentInput)
    
})
//clears the screen and memory entirly
clearButton.click(function(){
    currentInput  = ""
    inputBox.val("")
})
// removes the last inputed number or operator
deleteButton.click(function(){
   let del = currentInput.slice(0,-1)
   currentInput=del
    inputBox.val(currentInput)
})
// handles evaluation and checks for errors to flag them
equalButton.click(function(){
     if (currentInput.includes("**")){
        inputBox.val("Error")
        currentInput="";
        return;
     }
    
    try { let result = eval(currentInput)
    currentInput=result.toString();
    inputBox.val(currentInput)}
    catch (error){
        
        currentInput = ""
        inputBox.val("Error")
        
    }
})
//handle dot button click and ensures that we dont have something like ".." 
dotButton.click(function(){
    const parts = currentInput.split(/[\+\-\*\/]/)
    let currentNumber = parts[parts.length -1];
    if (currentNumber.includes(".")){
        return "";
    }
        currentInput = currentInput + "."
        inputBox.val(currentInput)
    })
//handle percent button click
percentButton.click(function(){
     let clickedPercent = $(this).data("val");
    if(currentInput==""){
        return;
    }
    try{
        let value = eval(currentInput);
        let result = value/100;
        currentInput=result.toString();
        inputBox.val(currentInput)
    }
    catch (error){
        inputBox.val("Error");
        currentInput = "";
    }
   
});
//handles color toggle in the buttons
bulb.click(function (){
   $(".icon, .c, .perc, .del ").toggleClass("style2")
    $(".num, .bulb, .dot,.c").toggleClass("style1")
})