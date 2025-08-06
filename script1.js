let buttons=document.querySelectorAll("img");
let msg=document.getElementById("msg");
let msgContainer=document.querySelector(".msg_container");
let user_score=document.getElementById("user_score");
let comp_score=document.getElementById("comp_score");
let reset=document.getElementById("reset");


reset.addEventListener('click',()=>{
    user_count=0;
    comp_count=0;
    user_score.innerText=user_count;
    comp_score.innerText=comp_count;
})
const computerMove=()=>{
     let move=["Rock","Paper","scissor"];
     let n=Math.floor(Math.random()*3);
     console.log(move[n]);
     return move[n];
}

let userWin=true;
const playGame=(userId)=>{
    let userMove=userId;
    let computerMov = computerMove();
    if(userMove===computerMov)
    {
          msg.innerText="Game was Draw";

         msgContainer.style.backgroundColor="black";
    }
    else if(userMove==="Rock")
    {
        userWin=computerMov==="scissor"? true : false;
          Result(userWin);
    }
    else if(userMove==="Paper")
    {
         userWin=computerMov==="Rock"? true : false;
           Result(userWin);
    }
    else if(userMove==="scissor")
    {
         userWin=computerMov==="Paper"? true : false;
           Result(userWin);
    }
    
  
}
let user_count=0,comp_count=0;
const Result=()=>{
    if(userWin)
    {   user_count++;
        msg.innerText="user Win ";
        msgContainer.style.backgroundColor="green";
        user_score.innerText=user_count;
        
    }
    else{
        comp_count++;
        msg.innerText="User loose..computer win";
         msgContainer.style.backgroundColor="red";
         comp_score.innerText=comp_count;
    }
}

buttons.forEach((but)=>{
    but.addEventListener('click',()=>{
        let user=but.getAttribute("id");
        playGame(user);
    })
})



