
const gen=document.querySelector("#generate")
const pass=document.querySelector("#pass")
const range=document.querySelector("#range")
const rangeVal=document.querySelector("#rangeVal")

const upper=document.querySelector("#upper")
const lower=document.querySelector("#lower")
const num=document.querySelector("#num")
const sym=document.querySelector("#sym")


range.addEventListener('input',(e)=>{
    rangeVal.innerText=e.target.value
})

gen.addEventListener('click',()=>{
    let capital="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let small="abcdefghijklmnopqrstuvwxyz"
    let number="0123456789"
    let symbol="@#$%^&*(){}<>?/"

    let finalPass=''

    if(upper.checked){
        finalPass+=capital;
    }
    if(lower.checked){
        finalPass+=small;
    }
    if(num.checked){
        finalPass+=number;
    }
    if(sym.checked){
        finalPass+=symbol;
    }
    

    let genPass=''

    for(let i=0;i<range.value;i++){
        let random=Math.floor(Math.random()*finalPass.length)
        genPass+=finalPass[random]
    }
    pass.innerText=genPass
})