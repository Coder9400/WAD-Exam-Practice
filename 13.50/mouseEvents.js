let h1 = document.querySelector('h1');

h1.addEventListener('mouseover',()=>{
    h1.style.color = "red";
})

h1.addEventListener("mouseout",()=>{
    h1.style.color = "blue";
})

document.addEventListener('keydown',(event)=>{
    // event.keyCode -> is used to get the keycode
    let i = event.key;
    if (i == 'a' || i == 'e' || i == 'o' || i == 'u' || i == 'i' || i == 'A' || i == 'E' || i == 'O' || i == 'U' || i == 'I') {
       alert("Vowel Is Pressed")
    }
})
let p = document.querySelector('p');
let button = document.querySelector('click',()=>{
    let dt = new Date();
    p.innerText = dt.toLocaleString;
});
