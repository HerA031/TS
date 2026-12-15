const greetUser = (name) => {
    console.log(name);
};
greetUser('Alice');
const printFruits = (fruits) => {
    fruits.forEach((f) => {
        console.log(`🍎 ${f}`);
    });
};
printFruits(["사과", "바나나", "오렌지"]);
function fail(message) {
    throw new Error(message);
}
export {};
