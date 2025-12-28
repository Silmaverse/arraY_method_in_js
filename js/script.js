 //argument pass from function
 function myDetails(name , fnName){
    console.log(name)
    fnName("Kemon  acho")
 }

 function greet(msg){
    console.log(msg)
 }

 myDetails('Silma Subah' , greet)

 //function return from function
function msg(name){
    console.log(name)
    return function options(menu){
        console.log(menu)
    }
}

msg("HI there")("coffee")

// function store in variable

function myDetails(msg){
    console.log(`yeh ek function hai ${msg}`)
}
 let fnname= myDetails
fnname("varibelwala")

//map 
function getsquare(item){
    return item*item
}
let arr=[2, 4, 6, 8,12]
let doublearr =arr.map(getsquare)
console.log(doublearr)

const obj={
    name:"Zonayed Ahmed",
    age:20
}

let newArr = arr.map(function (item ,index , fullarray){
    console.log( index +" at " + item + "and fullarray is " + fullarray);
    console.log(this)
},obj)

const newArr6 = arr.map((item)=> item *item)
console.log(newArr6)

//filter
function getEven(item){
    return item %2==0
}
let arrEven=[2, 4, 6, 8,3,5]
let evenArr =arrEven.filter(getEven)
console.log(evenArr)

let newArreven = arrEven.filter(function (item ,index , fullarray){
    console.log( index +" at " + item + "and fullarray is " + fullarray)
})

const newArreven6 = arrEven.filter((item)=> item %2==0)
console.log(newArreven6)

//reduce method
function getSum(sum ,item){
    return sum+=item;
}
let arrSum=[2, 4, 6, 8,3,5]
let arrtotal =arrSum.reduce(getSum ,0)
console.log(arrtotal)

let newArrSum = arrSum.reduce(function (sum ,item ,index , fullarray){
    console.log( index +" at " + item + "and fullarray is " + fullarray + " and sum is "+ sum)
    
    return sum+=item;
    

},0)

const newSumArr6 = arrSum.reduce((sum ,item)=>sum+=item ,0 )
console.log(newSumArr6)


// arrow function

const double= (a,b)=>a+b;
console.log(double(3,2))

// some method
let arrval= ['hello' , 1 ,2 ,3 , 'Bangla' , 5 ,'World' , 7 ,8]

let val=arrval.some((item)=> {
    console.log(`Current Elemnet  : ${item}`)
    return item == 5
})
console.log(val)

//every
let arrnum=[1, 1 ,3,1,1,1]
let val2=arrnum.every((item)=>{
    return item === 1
})
console.log(val2)