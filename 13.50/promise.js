const placeOrder = (callBack) => {
    console.log("Rs.1000 Payment is in progress");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Payment is Received Successfully");
            resolve(callBack);
            reject("Payment Failed");
        }, 3000);
    })
}

const prepareOrder = (callBack) => {
    console.log("Your Food is under Preparation");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Your Food is Prepared");
            resolve(callBack);
            reject("Sorry Food Items Are Over");
        }, 3000);
    })
}

const deliverOrder = (callBack) => {
    console.log("Waiting for Delivery Boy");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Delivery Boy has picked up your Order");
            resolve(callBack);
            reject("Sorry Deleviery Boy are not free");
        })
    })
}

const doneOrder = () => {
    console.log("Your Order is almost Delivered");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("Open the door Delivery boy is there")
            resolve();
            reject("Delivery Boy ate your food");
        }, 3000);
    })
}

placeOrder()
    .then(() => {
        return prepareOrder()
    })
    .then(() => {
        return deliverOrder()
    })
    .then(() => {
        return doneOrder()
    })