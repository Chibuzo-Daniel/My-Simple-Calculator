let currentInput ="";
let previousInput = "";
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
    currentInput= currentInput + clickedButton;
    inputBox.val(currentInput);
})
// get the clicked operator and display it on the screen alongside the inputed number(s)
//  and ensure that operators does not get repeated immediately after itself

operatorButtons.click(function(){
    let clickedOperator = $(this).data("val");
    operator = clickedOperator;
    const lastChar = currentInput.slice(-1)
    const operators =["%","+","/","-","*"]
    if (operators.includes(lastChar)){
        return ;
    }
    currentInput = currentInput + clickedOperator
inputBox.val(currentInput)
    
})
//clears the screen and memory entirly

clearButton.click(function(){
    currentInput  = ""
    inputBox.val("")
})
deleteButton.click(function(){
   let del = currentInput.slice(0,-1)
   currentInput=del
    inputBox.val(currentInput)
})
//var me = currentInput.length();

//handle evaluation ones equals button is clicked

equalButton.click(function(){
    try { let result = eval(currentInput)
    currentInput=result.toString();
    inputBox.val(currentInput)}
    catch (error){
        
        currentInput = ""
        inputBox.val("Error")
        
    }
})
//handle dot button click

dotButton.click(function(){
    if (!currentInput.includes(".")){
        currentInput = currentInput + "."
        inputBox.val(currentInput)
    }})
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

bulb.click(function (){
   $(".icon, .c, .perc, .del ").toggleClass("style2")
    $(".num, .bulb, .dot,.c").toggleClass("style1")
})

