//1 each number is double
let number = [1,2,3,4]

let double = arr => arr*2 ;
let doublenum = number.map (double)

console.log(doublenum);




//2 add 5 to each num
let item1 = [10,20,30,40]

let add = num => num+5

let newnum = item1.map(add);
console.log (newnum);



//3  filter even num

let numbers = [1,2,3,4,5,6];

let even = item => item % 2 === 0;

let res = numbers.filter(even);

console.log(res);



//4 Filter Numbers Greater Than 50


let input = [10, 55, 78, 23, 90, 44]

let biger = item => (item > 50);

let result = input.filter(biger);

console.log(result)




//5 find the negative number

let inputs = [3, 7, -2, 8, -5, 9]

let negnum = item => (item < 0);

let result1 = inputs.find(negnum);

console.log(result1);



//6 print each element

let given = [5, 10, 15, 20];

let upper = item =>
    
console.log(item);

given.forEach(upper);




//7 return array of their squares.

let number2 = [2, 3, 4, 5];

let square = num => num * num;

let squarenum = number2.map(square);

console.log(squarenum);




//8 count number gatter then 10


let number3 = [2, 5, 12, 18, 7, 25];

let greaterthan = num => num > 10;

let count = number3.filter(greaterthan).length;

console.log(count);



//10 find the first odd number grater then 10

let from = [2, 4, 11, 13, 8, 15];

const grater2 = num => num % 2 === 1 && num > 10;

const res2 = from.find(grater2)

console.log(res2);




//12 Get All Odd Numbers and Square Them


let serialnum = [1,2,3,4,5,6,7]

const oddnum = num => num % 2 === 1 ;

const square1 = num=> num * num

const res3 = serialnum.filter(oddnum).map(square1)

console.log(res3)

