let box=document.querySelectorAll(".box");
let resetButton=document.querySelector('.reset');
let msg=document.querySelector("#win_para");
let newBtn=document.querySelector("#new_game");

let turnO=true;
const winPattern=[[0,1,2],
                [3,4,5],
                [6,7,8],
                [0,4,8],
                [2,4,6],
                [0,3,6],
                [1,4,7],
                [2,5,8]];
let count=0;
box.forEach((boxes)=>{
   
   boxes.addEventListener('click',()=>{
     
      if(turnO===true)
      {
         boxes.innerText="O";
         boxes.style.color="green";
         turnO=false;
      }
      else{
         boxes.innerText="X";
         boxes.style.color="brown";
         turnO=true;
      }
      boxes.disabled=true;
         count++;
      checkWinner(count);
       
   });
});
const disableboxes=()=>{
   for(let boxes of box)
   {
      boxes.disabled=true;
   }
}


const showWinner=(winner)=>{
      msg.innerText=`Congratulations.... winner is  ${winner}`;
      msg.classList.remove("hide");  
      turnO=true;
      disableboxes();
}
const draw=()=>{
   msg.innerText="Draw";
   msg.classList.remove("hide");
}
const enableboxes=()=>{
   for(let boxes of box)
   {
      boxes.disabled=false;
   }
   msg.classList.add("hide");
   turnO=true;
}



const checkWinner=(count)=>{
    for(let pattern of winPattern){
      
         let pos1=box[pattern[0]].innerText;
         let pos2=box[pattern[1]].innerText;
         let pos3=box[pattern[2]].innerText;
        
         if(pos1!="" && pos2!="" && pos3!=""){
             
            if(pos1===pos2 && pos2===pos3){
               msg.classList.add("hide");
               showWinner(pos1);
               count=0;
            }
            else if(count===9){
             count=0;
              draw();
            }
        
         }
        
        
      }
        
    }

    
const resetGame=()=>{
   for(let boxes of box){
      boxes.innerText="";
   }
   count=0;
   enableboxes();
}

 resetButton.addEventListener('click',resetGame);
newBtn.addEventListener('click',resetGame);