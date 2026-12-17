const orderCoffee = (size) => {
    return `${size} 사이즈 주문`;
};
console.log(orderCoffee("L"));
const JOBS = ["warrior", "mage", "archer"];
const pick = "warrior";
function reducer(list, action) {
    switch (action.type) {
        case "CREATE":
            return [...list, action.text];
        case "DELETE":
            return list.filter((_, i) => i !== action.id);
    }
}
console.log(reducer(["a"], {
    type: "CREATE",
    text: "b"
}));
export {};
