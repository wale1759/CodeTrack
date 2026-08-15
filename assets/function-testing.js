const items =[
    {
        id: 1,
        product: "Iphone",
        stock: 3,
        available: true
    },
  {
    id: 1,
    product: "iphone",
    stock: 3,
    available: true
  },
  {
    id: 2,
    product: "ipad",
    stock: 12,
    available: false
  },
  {
    id: 3,
    product: "computer",
    stock: 7,
    available: true
  },
  {
    id: 4,
    product: "iphone",
    stock: 0,
    available: false
  },
  {
    id: 5,
    product: "ipad",
    stock: 5,
    available: true
  },
  {
    id: 6,
    product: "computer",
    stock: 18,
    available: true
  },
  {
    id: 7,
    product: "iphone",
    stock: 9,
    available: false
  },
  {
    id: 8,
    product: "computer",
    stock: 2,
    available: false
  },
  {
    id: 9,
    product: "ipad",
    stock: 14,
    available: true
  },
  {
    id: 10,
    product: "iphone",
    stock: 21,
    available: true
  }
];

let currentItem = items[5]

function canUseItem(items){
    if (!items){
        return "Invalid input"
    }else{
    
switch (items.available) {
    case true:
      return `${items.product} is available`
       
    case false:
        return `${items.product} is unavailable`
        
    default:
       console.log('invalid')
       break;     
}
}
}


const math = items.map((items)=>{
    return items.id * 3
})
console.log(math)

const filt = items.filter((item)=>{
  return item.product === "iphone"
})
console.log(filt)

const filt2 = items.filter((item)=>{
    return item.stock <= 10 ? `user ${items.id} stocks are in adequate units`
    : ` user ${items.id} You're gradually running out of stock`
})

console.log(filt2)




