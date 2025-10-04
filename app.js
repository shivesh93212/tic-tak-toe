let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");

let turno = true;
const patterns= [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];
    

let count=0;
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turno){
            box.innerText="O";
            turno=false;
        }
        else{
            box.innerText="X";
            turno=true;
        }
        box.disabled=true;
        
        checkWinner();
       
    });
});

const checkWinner=()=>{
    
    for(let patt of patterns){
        let pos1=boxes[patt[0]].innerText;
        let pos2=boxes[patt[1]].innerText;
        let pos3=boxes[patt[2]].innerText;
        
        if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1==pos2 && pos1==pos3){
                disableBoxes();
                alert(`${pos1} is winner`);
               
               
            }
        }
        
    }
     count++;
     if(count==9){
        alert("Match Draw");
     }
};
  
const disableBoxes=()=>{
    for (let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes=()=>{
    for (let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
};
const resetGame=()=>{
    turno=true;
    count=0;
    enableBoxes();
};
resetBtn.addEventListener("click",resetGame);



