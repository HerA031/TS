function calculateAverage(scores) {
    let total = scores.reduce((sum, score) => sum + score, 0);
    const result = total / scores.length;
    return Number(result.toFixed(2));
}
let marks = [75, 90, 85];
console.log(`평균 : ${calculateAverage(marks)}`);
let fruits = ["apple", "banana", "cherry", "blueberry"];
const filterFruits = (fruits) => {
    return fruits.filter(fruit => fruit.startsWith('b'));
};
console.log(`B로 시작하는 과일: ${filterFruits(fruits)}`);
let mixed = [42, "hello", true];
const printTypes = (arr) => {
    arr.forEach((item, index) => {
        console.log(`Index : ${index} :${item} (type :${typeof item})`);
    });
};
printTypes(mixed);
export {};
