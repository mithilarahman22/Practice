// length of array

let array1 = ["red", "green","black","white","blue"]

console.log(array1.length);




// array to string

let fruit=["Apple", "Banana", "Mango"]

let mylist = fruit.toString();

console.log(mylist)




//single item print

const colour = ["red", "green","black","white","blue"]
let cal1 = colour.at(2);
console.log(cal1)



//joining array

let class1=["A","B","C"]
let class2 =["D","E"]

let class3=class1.concat(class2)
console.log(class3)



//slice array

let number=[10, 20, 30, 40, 50, 60]
let sclice_N = number.slice(2,5)

console.log(sclice_N)




//laveling nested array

let array2 =  [1, [2, 3], [4, [5]]]

let N_array =array2.flat(2)

console.log(N_array)