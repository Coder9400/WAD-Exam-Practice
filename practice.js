let input = document.querySelector("input");
let btn = document.querySelector("button");
let p = document.querySelector("p");
let n;
btn.addEventListener("click",()=>{
    n = Number(input.value);
    let result = "Answer :- ";
    let a = 1;
    for(let i=1;i<=n;i++){
        result = result+a+" ";
        a+=2;
    }
    p.innerText = result;
})