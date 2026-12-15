const getPersonInfo = () => {
    return ["Bob", 30];
};
let person = getPersonInfo();
console.log(`Name: ${person[0]}, Age: ${person[1]}`);
let product = ["Keyboard", 45000];
const [name, price] = product;
console.log(`상품명: ${name} ,가격 : ${price}`);
const displayUserInfo = (user) => {
    console.log(`이름 : ${user[0]}, 나이: ${user[1]}, 직업:${user[2]}`);
};
let userInfo = ["Jane", 28, "디자이너"];
displayUserInfo(userInfo);
export {};
