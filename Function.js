//create function

function sayhello(){
    console.log("hello world")
}

sayhello()





//print hello nayeem 

function greet (name){
    return "Hello" + name  
}

let n_greet = greet (" Nayeem");
console.log(n_greet);





//addition

function addition(a,b){
    let sum = a + b
    return sum
}

let addr = addition(10,30)
console.log ("sum is " + addr)



//even or odd number

function evennum(number){
    if(number % 2 === 0){
        console.log("This is Even num = " +number);
    }
    else{
        console.log("this is odd num = " +number);
    }

}

 evennum(10)





//print 1 to n number

function print(n){
    for (let i=1 ; i<= n ; i++){
        console.log(i)
    }

}


// count array length

function count(arr){
    let count_arr = arr.length
    return count_arr
} 

let myarr = ["Red","Red","Red","Red"]
console.log(count(myarr))

 


//capitalizetion

function capitalize(name) {
    return name[0].toUpperCase() + name + name.slice(1);
}

console.log(capitalize("nayeem"));




//some of arry num

function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

let newarr = [2, 2, 4, 4]
console.log(sumArray(newarr));




//maximum nmber in array

function findMax(arr) {
    return Math.max(...arr);
}

let arr = [4, 10, 20, 20, 9]
console.log(findMax(arr));  
