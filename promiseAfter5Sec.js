let promise = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Task Achieved Successfully");
    },5000);
})

promise.then((result)=>{
    console.log(result);
})
