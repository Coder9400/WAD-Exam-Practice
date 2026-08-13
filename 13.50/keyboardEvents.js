let inp = document.querySelector('#inp');
let p = document.querySelector('p');

inp.addEventListener("keydown", () => {
    let i = event.key;
    if (i == 'a' || i == 'e' || i == 'o' || i == 'u' || i == 'i' || i == 'A' || i == 'E' || i == 'O' || i == 'U' || i == 'I') {
        p.innerText = "Vowel Pressed";
        p.style.backgroundColor = "Red";
    }
})

inp.addEventListener("keyup", () => {
    setTimeout(() => {
        p.style.backgroundColor = "white";
        p.innerText = " ";
    }, 1000)

})