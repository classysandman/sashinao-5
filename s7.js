const cart = [
    {title: "Laptop", price: 2000, quantity: 1, discPerc: 10},
    {title: "Mouse", price: 50, quantity: 1, discPerc: 0},
    {title: "Keyboard", price: 100, quantity: 1, discPerc: 20}

]


function getTotalPrice(array) {
    return array.reduce((sum, item) => {
        const discount = item.price * (item.discPerc / 100);
        const finalPrice = (item.price - discount) * item.quantity;
        return sum + finalPrice;
    }, 0);
}


console.log(getTotalPrice(cart));
