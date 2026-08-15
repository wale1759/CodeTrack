const user =[
{
    id: 1,
    name: "Olaitan Badmus",
    role: "manager",
    emailVerified: true,
    accountStatus: "suspended"
},
{
    id: 2,
    name: "Chinedu Okafor",
    role: "admin",
    emailVerified: false,
    accountStatus: "active"
},
{
    id: 3,
    name: "Aisha Bello",
    role: "user",
    emailVerified: true,
    accountStatus: "inactive"
},
{
    id: 4,
    name: "Daniel Adeyemi",
    role: "manager",
    emailVerified: false,
    accountStatus: "active"
},
{
    id: 5,
    name: "Fatima Yusuf",
    role: "user",
    emailVerified: false,

    accountStatus: "suspended"
},
{
    id: 6,
    name: "Emeka Nwosu",
    role: "admin",
    emailVerified: true,
    accountStatus: "inactive"
},
{
    id: 7,
    name: "Tolu Adebayo",
    role: "user",
    emailVerified: true,
    accountStatus: "active"
},
{
    id: 8,
    name: "Samuel Eze",
    role: "manager",
    emailVerified: false,
    accountStatus: "inactive"
},
{
    id: 9,
    name: "Zainab Ibrahim",
    role: "admin",
    emailVerified: true,
    accountStatus: "active"
},
{
    id: 10,
    name: "Michael Johnson",
    role: "user",
    emailVerified: false,
    accountStatus: "active"
},
{
    id: 10,
    name: "Mickl Obi",
    role: "moderator",
    emailVerified: false,
    accountStatus: "active"
}

]

// function canAccessDashboard(user) {
//   if (!user.emailVerified) {
//     return false;
//   }

//   if (user.accountStatus !== "active") {
//     return false;
//   }

//   return user.role === "admin" || user.role === "manager";
// }

// const canAccessResult = canAccessDashboard(currentUser)
// canAccessDashboard === true ? console.log(`${currentUser.role} can access result`)
//  : console.log(`${currentUser.role} cannot access result`)

// const UserLogin = (user)=>{
//     if (user.role === "user" &&
//          user.accountStatus === "active"
//         && user.emailVerified ===true){
//             return `Dear ${user.name}, You're successfully
//             logged in to our website`
//         }else{
//             return `Dear ${user.name}, You cannot login to our 
//             website`
//         }
// }

// const customer1 = UserLogin(currentUser)
// console.log(customer1)



// const userLogin = (user) => {
//   if (
//     user.role === "user" &&
//     user.accountStatus === "active" &&
//     user.emailVerified === true
//   ) {
//     return `Dear ${user.name}, you're successfully logged in to our website.`; 
//   }

//   return `Dear ${user.name}, you cannot log in to our website.`;
// };

// const cust1 = userLogin(currentUser)
// console.log(cust1)

///////////////////////////////////////
let currentUser = user[2]
// const Adminsection =(user)=>{
//     if(!user.role === "user" && 
//     !user.role === "moderator")
//     return false;
//     if(!user.accountStatus === "active"){
//     return false;
//     }

//     return user.role === "manager" || user.role ==="admin"
// }

// const Administration1 = Adminsection(currentUser)
// !Administration1 === false ? 

// console.log(`${currentUser.name} You can access the backend of the webpage`) 
// : console.log(`Unauhorized access`)

//////////////////////////////////////////////////////

// currentUser = user[9]
// const userRole =(user)=>{
//     if(!user.role === "user" || !user.accountStatus ==="active" || !user.emailVerified === true){
//         return false
//     }
//     return true
// }

// const userOnly = userRole(currentUser)
//  userOnly === true ? console.log(`Dear ${currentUser.name} Welcome to Walehub`): console.log(`Access denied`)

currentUser = user[5]

const admin = (user)=>{
   if(user.role !== "admin" && user.role !== "manager"){
    return false
   }
   return true
}

const adminaccess = admin(currentUser)
adminaccess === true ? console.log(`Dear ${currentUser.name} You're logged in to the serverSide`)

  : console.log( `This section is for admin staff only`)

//   fetch("https://dummyjson.com/users")
//   .then((response)=>response.json())
//   .then((data)=>console.log(data))
//   .then(error=>console.log(error))

//   fetch("https://api.open-meteo.com/v1/forecast?latitude=6.52&longitude=3.38&current=temperature_2m")
//   .then((res)=>res.json())
//   .then((data)=>console.log(data))
//   .then((error)=>console.log(error))

  //how to add, remove and delete items in an array

  const newArr = user.push({
      id: 10,
    name: "Van Vicker",
    role: "moderator",
    emailVerified: false,
    accountStatus: "active"

  })



//  user.pop()

//unshift is used for adding new first value
//shift is used for removing the first new value

user.unshift({
    id: 10,
    name: "Auto Fista",
    role: "Manager",
    emailVerified: false,
    accountStatus: "active"
})



user.shift()

if (!currentUser.emailVerified) {
  console.log("Verify Your email");
} else if (currentUser.accountStatus !== "active") {
  console.log("Account cannot access this dashboard");
}else{
    switch (currentUser.role) {
        case "admin":
            console.log("You are currently logged in as Admin")
            
            break;

             case "manager":
            console.log("You are currently logged in as manager")
            
            break;

             case "user":
            console.log("You're currently logged in as user")
            
            break;

             case "moderator":
            console.log("You are currently logged in as moderator")
            
            break;
    
        default:
            console.log("You are not an elegible user")
            break;
    }
}
console.log(currentUser)

