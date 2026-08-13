let form = document.querySelector('form');
form.addEventListener("click",()=>{
    console.log(form.elements.length);
});

document.addEventListener("click",(event)=>{
    if(event.button ==1){
        console.log("Left mouse button is clicked");
    }
    else if(event.button ==2){
        console.log("middle button is pressed");
    }
    else if(event.button ==3){
        console.log("Right mouse button is presses");
    }
})