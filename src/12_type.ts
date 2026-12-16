type Status = "success" | "error" | "loading"

type ApiResponse= {
    status:Status
    data?:any
    error?:string
}

const handleResponse=(response:ApiResponse)=>{
    if(response.status=="success"){
        console.log(`Id:${response.data.id},Name:${response.data.name}`)
    }else if(response.status=="error"){
        console.log(`Data :${response.error}`)

    }else{
        console.log("Loading중,,,,")
    }
}

handleResponse({
    status:"success",
    data:{
        id:1,
        name:'alice'
    }
})
handleResponse({
    status:"error",
    error:"잘못됬습니다!"
})
handleResponse({
    status:'loading'
})


