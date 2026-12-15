enum Status {
    Pending="PENDING",
    Approved="APPROVED",
    Rejected="REJECTED"
}

const getStatusMessage=(status:Status):string=>{
    switch(status){
        case Status.Pending:
            return "대기중입니다."

        case Status.Approved:
            return "승인되었습니다."
        case Status.Rejected:
            return "거절되었습니다."
    }
}

console.log(Status.Rejected);

enum Role{
    Admin,
    User,
    Guest
}

const canAccessDashboard =(role:Role):boolean=>{
return role==Role.Admin || role==Role.User
}

console.log(canAccessDashboard(Role.Guest))

enum Color{
    Red=0, 
    Green=1, 
    Blue=2
}

let colorName:string = Color[0]

console.log(colorName)