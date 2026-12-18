localStorage.setItem("username","Pratham");
// setting the value
localStorage.setItem("username","Kartik");
// updating the value
let uname = localStorage.getItem("username");
console.log(uname);

if(localStorage.getItem("username")!==null){
    console.log("User exists");
}
else{
    console.log(`data not exists`);
}

localStorage.removeItem("username");

localStorage.clear();

