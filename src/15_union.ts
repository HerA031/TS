function printId(id: string | number) {
  console.log("ID:", id);
}

printId(101);
printId("user123"); 

const formatInput=(input:string | number):string=>{

    if(typeof input=="number"){
        return input.toFixed(3)
    }else if(typeof input=="string"){
        return input.toLowerCase()
    }else{
        return "숫자나 문자를 입력해 주세요.."
    }

}
console.log(formatInput("HELLO"))
console.log(formatInput(456778))
console.log(formatInput(true))


const logItems=(items:string[] | string):void=>{

    if(Array.isArray(items)){
        items.forEach((item)=>console.log(item))
    }else{
        console.log(items)
    }

}


logItems(["hello","world"])
logItems("hello")

function double(value: number | string): number | string {
  if (typeof value=="number") {
    return value * 2;
  }
  return value.repeat(2);
}

console.log(double(3));     // → 6
console.log(double("ab"));  // → "abab"

interface User {
  id: number;
  name: string;
  email?: string;
}

const u: User = { id: 1, name: "Kim" };  // ✅ 오류 없음
console.log(u)