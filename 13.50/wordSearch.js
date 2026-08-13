let arr = ["Pratham", "Vraj", "Nisarg", "Jay", "Rhythm"];

let word = "Rhythm";

for (let i = 0; i < arr.length; i++) {
    if (arr[i] == word) {
        console.log("Word Found");
        console.log("Index : ", i);
        break;
    }
}