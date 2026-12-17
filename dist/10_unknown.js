const processInput = (value) => {
    if (typeof value === "string") {
        console.log(`String : ${value.toUpperCase()}`);
    }
    else if (typeof value === "number") {
        console.log(`Number : ${value.toFixed(2)}`);
    }
    else {
        console.log(`Unknown Type`);
    }
};
processInput("Hello");
processInput(123);
processInput(true);
export {};
