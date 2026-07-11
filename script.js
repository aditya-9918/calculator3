/* =====================================================
   PREMIUM APPLE LIQUID GLASS CALCULATOR
   SCRIPT.JS
===================================================== */


// =====================
// ELEMENTS
// =====================

const display = document.getElementById("display");
const historyText = document.getElementById("historyText");

const themeBtn = document.getElementById("themeBtn");

const historyBtn = document.getElementById("historyBtn");
const backBtn = document.getElementById("backBtn");

const calculatorView = document.getElementById("calculatorView");
const historyView = document.getElementById("historyView");

const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

const copyBtn = document.getElementById("copyBtn");
const soundBtn = document.getElementById("soundBtn");

const clickSound = document.getElementById("clickSound");

const buttons = document.querySelectorAll(
    ".buttons button:not(#historyBtn)"
);


// =====================
// VARIABLES
// =====================

let expression = "";

let sound = true;

let history =
JSON.parse(localStorage.getItem("calcHistory")) || [];


// =====================
// DISPLAY
// =====================

function updateDisplay(){

    display.value = expression || "0";

}



// =====================
// SOUND
// =====================

function playSound(){

    if(sound && clickSound){

        clickSound.currentTime = 0;

        clickSound.play()
        .catch(()=>{});

    }

}



// =====================
// ADD VALUE
// =====================

function addValue(value){


    const operators = {

        "×":"*",
        "÷":"/",
        "−":"-"

    };


    expression += operators[value] || value;


    updateDisplay();

}



// =====================
// CLEAR
// =====================

function clearDisplay(){

    expression="";

    historyText.textContent="";

    updateDisplay();

}



// =====================
// DELETE
// =====================

function deleteValue(){

    expression =
    expression.slice(0,-1);


    updateDisplay();

}



// =====================
// CALCULATE
// =====================

function calculate(){

    try{


        let result = eval(expression);


        result = Number(
            result.toFixed(8)
        );


        historyText.textContent =
        expression + " =";


        saveHistory(
            expression + " = " + result
        );


        expression = String(result);


        updateDisplay();


    }

    catch{


        display.value="Error";

        expression="";

    }

}



// =====================
// HISTORY SAVE
// =====================

function saveHistory(item){


    history.unshift(item);


    if(history.length > 30){

        history.pop();

    }


    localStorage.setItem(
        "calcHistory",
        JSON.stringify(history)
    );


    showHistory();

}



// =====================
// SHOW HISTORY
// =====================

function showHistory(){


    historyList.innerHTML="";


    history.forEach(item=>{


        const li=document.createElement("li");


        li.textContent=item;


        li.onclick=()=>{


            expression =
            item.split("=")[1].trim();


            updateDisplay();


            openCalculator();


        };


        historyList.appendChild(li);


    });


}



// =====================
// OPEN HISTORY
// =====================

function openHistory(){

    calculatorView.style.display="none";

    historyView.style.display="block";

}



// =====================
// CLOSE HISTORY
// =====================

function openCalculator(){

    calculatorView.style.display="block";

    historyView.style.display="none";

}



// =====================
// BUTTON EVENTS
// =====================

buttons.forEach(button=>{


    button.addEventListener(
        "click",
        ()=>{


        playSound();


        let value =
        button.textContent.trim();



        switch(value){


            case "AC":

                clearDisplay();

                break;



            case "DEL":

                deleteValue();

                break;



            case "=":

                calculate();

                break;



            case "%":

                expression =
                String(
                    Number(expression)/100
                );

                updateDisplay();

                break;



            default:

                addValue(value);


        }


    });


});




// =====================
// HISTORY BUTTON
// =====================

historyBtn.onclick=()=>{

    playSound();

    openHistory();

};



// BACK BUTTON

backBtn.onclick=()=>{

    openCalculator();

};




// =====================
// CLEAR HISTORY
// =====================

clearHistoryBtn.onclick=()=>{


    history=[];


    localStorage.removeItem(
        "calcHistory"
    );


    showHistory();


};




// =====================
// DARK LIGHT MODE
// =====================

if(
localStorage.getItem("theme")==="light"
){


    document.body.classList.add("light");


    themeBtn.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}



themeBtn.onclick=()=>{


    document.body.classList.toggle(
        "light"
    );


    if(
    document.body.classList.contains("light")
    ){


        localStorage.setItem(
            "theme",
            "light"
        );


        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    else{


        localStorage.setItem(
            "theme",
            "dark"
        );


        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }


};




// =====================
// COPY
// =====================

copyBtn.onclick=()=>{


    navigator.clipboard.writeText(
        display.value
    );


    copyBtn.innerHTML =
    '<i class="fa-solid fa-check"></i>';



    setTimeout(()=>{


        copyBtn.innerHTML =
        '<i class="fa-regular fa-copy"></i>';


    },1000);


};




// =====================
// SOUND TOGGLE
// =====================

soundBtn.onclick=()=>{


    sound=!sound;


    soundBtn.innerHTML =
    sound

    ?

    '<i class="fa-solid fa-volume-high"></i>'

    :

    '<i class="fa-solid fa-volume-xmark"></i>';

};




// =====================
// KEYBOARD SUPPORT
// =====================

document.addEventListener(
"keydown",
(e)=>{


    let key=e.key;



    if(
    historyView.style.display==="block"
    ){

        return;

    }



    if(
    !isNaN(key)
    ){

        addValue(key);

    }


    else if(
    ["+","-","*","/","."].includes(key)
    ){

        addValue(key);

    }


    else if(key==="Enter"){

        calculate();

    }


    else if(key==="Backspace"){

        deleteValue();

    }


    else if(key==="Escape"){

        clearDisplay();

    }


});



// INITIAL LOAD

updateDisplay();

showHistory();