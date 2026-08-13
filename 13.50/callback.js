const placeOrder = (callBack) => {
    console.log("Rs.600 Payment is in Progress");
    setTimeout(() => {
        console.log("Payment is Done Successfully, Order Placed!!");
        callBack();
    }, 3000)
}

//? ---------------------------------------------------------------------

const prepareOrder = (callBack) => {
    console.log("Your Food is Preparing");
    setTimeout(() => {
        console.log("Food Is Prepared and ready to Deliver");
        callBack();
    }, 3000)
}

//? ---------------------------------------------------------------------

const deliverOrder = (callBack) => {
    console.log("Finding Delviery Partner");
    setTimeout(() => {
        console.log("Delivery Partner Is found Successfully");
        callBack();
    }, 3000)
}

//? ---------------------------------------------------------------------

const doneOrder = () => {
    console.log("Order is almost Delivered");
    setTimeout(() => {
        console.log("Open the door! Delivery Boy is there");
    }, 3000)
}

//? ---------------------------------------------------------------------

placeOrder(() => {
    prepareOrder(() => {
        deliverOrder(() => {
            doneOrder();
        })
    })
})