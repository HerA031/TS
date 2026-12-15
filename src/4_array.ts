function calculateAverage(scores:number[]):number{
    let total = scores.reduce((sum, score)=>sum+score,0)
    const result = total/scores.length
    return Number(result.toFixed(2))
}


let marks:number[]=[75,90,85]


console.log(`평균 : ${calculateAverage(marks)}`)

let fruits:string[]=["apple","banana","cherry","blueberry"]


const filterFruits=(fruits:string[]):string[]=>{
    return fruits.filter(fruit=>fruit.startsWith('b'))
}

console.log(`B로 시작하는 과일: ${filterFruits(fruits)}`)

let mixed:any[]=[42,"hello",true]

const printTypes=(arr:any[]):void=>{

    arr.forEach((item, index)=>{

        console.log(`Index : ${index} :${item} (type :${typeof item})`)
    })
}

printTypes(mixed)