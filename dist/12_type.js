const handleResponse = (response) => {
    if (response.status == "success") {
        console.log(`Id:${response.data.id},Name:${response.data.name}`);
    }
    else if (response.status == "error") {
        console.log(`Data :${response.error}`);
    }
    else {
        console.log("Loading중,,,,");
    }
};
handleResponse({
    status: "success",
    data: {
        id: 1,
        name: 'alice'
    }
});
handleResponse({
    status: "error",
    error: "잘못됬습니다!"
});
handleResponse({
    status: 'loading'
});
const circle = {
    radius: 5,
    area: function () {
        return Number((Math.PI * this.radius ** 2).toFixed(2));
    }
};
console.log(`Circle Area: ${circle.area()}`);
const products = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Mouse", price: 200 }
];
const calculateTotal = (products) => {
    return products.reduce((sum, product) => sum + product.price, 0);
};
console.log(`Total Price: ${calculateTotal(products)}`);
export {};
