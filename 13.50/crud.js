let emp = [];

let n, i, a, s;
let num;

creat = function () {
    n = prompt("Enter the name : ");
    i = Number(prompt("Enter the id : "));
    a = Number(prompt("Enter the age : "));
    s = Number(prompt("Enter the salary : "));
    let p = {
        name: n,
        id: i,
        age: a,
        salary: s
    };
    emp.push(p);
}

ret = function () {
    i = Number(prompt("Enter the id : "));
    let f = false;
    for (let o = 0; o < emp.length; o++) {
        k = emp[o];
        if (k.id == i) {
            console.log("Name : ", k.name);
            console.log("ID : ", k.id);
            console.log("Age : ", k.age);
            console.log("Salary : ", k.salary);
            f = true;
            break;
        }
    }
    if (f == false)
        console.log("Employee Not found");
};

function update() {
    i = Number(prompt("Enter the id : "));
    let k;
    let f = false;
    for (let o = 0; o < emp.length; o++) {
        k = emp[o];
        if (k.id == i) {
            k.name = prompt("Enter the name : ");
            k.id = Number(prompt("Enter the id : "));
            k.age = Number(prompt("Enter the age : "));
            k.salary = Number(prompt("Enter the salary : "));
            f = true;
            break;
        }
    }
    if (f == false)
        console.log("Employee Not found")
}

function delet() {
    i = Number(prompt("Enter the id : "));
    let f = false;
    for (let o = 0; o < emp.length; o++) {
        k = emp[o];
        if (k.id == i) {
            i = o;
            f = true;
            break;
        }
    }
    if (f == true) {
        emp.splice(i, 1);
        console.log("employee Deleted Successfully");
    } else if (f == false)
        console.log("Employee Not found")
}

function display() {
    let k;
    for (let o = 0; o < emp.length; o++) {
        k = emp[o];
        console.log("Name : ", k.name);
        console.log("ID : ", k.id);
        console.log("Age : ", k.age);
        console.log("Salary : ", k.salary);
    }
}

while (1) {
    (console.log("Press 1 -> To create employee"));
    (console.log("Press 2 -> To reterieve the employee info"));
    (console.log("Press 3 -> To update the employee"));
    (console.log("Press 4 -> To delete the employee"));
    (console.log("Press 5 -> To display all the employee"));
    (console.log("Press 6 -> To quit Operation"));
    num = Number(prompt("Enter the option : "));

    if (num == 1) {
        creat();
    } else if (num == 2) {
        ret();
    } else if (num == 3) {
        update();
    } else if (num == 4) {
        delet();
    } else if (num == 5) {
        display();
    } else if (num == 6) {
        break;
    } else {
        console.log("Invalid Selection");
    }
}