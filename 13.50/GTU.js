let p = document.querySelector('p');

let size = 16;

let x = setInterval(()=>{
    p.style.color="blue";
    p.style.fontSize = size + "px";
    size++;
    if(size>50)
        clearInterval(x);
},50);