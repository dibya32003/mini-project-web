let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-btn");
let displayWinner = document.querySelector(".msg")

let turn = true;

const winPatterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], 
            [2,5,8], [0,4,8], [2,4,6]];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("run");
        if(turn){
            box.innerText = "O";
            turn = false;
        }
        else{
            box.innerText = "X"
            turn = true;
        }
        box.disabled = true;
        myFunction();
    });
});

const myFunction = () => {
    for(let pattern of winPatterns){
        let b1 = boxes[pattern[0]].innerText;
        let b2 = boxes[pattern[1]].innerText;
        let b3 = boxes[pattern[2]].innerText;
        
        if(b1 != "" && b2 != "" && b3 !=""){
            if(b1 === b2 && b2 === b3){
                if(b1 === "O"){
                    displayWinner.innerText = `Player 1 is the WINNER`;
                    disableBox();
                }
                else if(b1 === "X"){
                    displayWinner.innerText = `Player 2 is the WINNER`;
                    disableBox();
                }
            }
        }
        
    }
}

const disableBox = () => {
    for(let box of boxes){
        box.disabled = true;
    }
    displayWinner.classList.remove("hide");
}

const enableBox = () => {
    turn = true;
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
    displayWinner.innerText = "";
    displayWinner.classList.add("hide");
}

resetBtn.addEventListener("click", enableBox);


