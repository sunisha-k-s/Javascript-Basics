//JSON
//javascript object notation
//data exchanging format
//Lightweight data-interchange format
//used to send data back-end and forth to a server as Text
//used with AJAX
//JSON format
let person={
    "name":"John",
    "age":40,
    "city":"NewYork"
}
//https://jsonlint.com/
let person1={
    name:"John",
    age:45,
    city:"Newyork"
}
let jsondata=JSON.stringify(person1);
console.log(jsondata);
//convert JSON to object
let obj=JSON.parse(jsondata);
console.log(obj);

//conditional statements
//ifelse
let age=20;
let gender="male";

if (age>18) {
    console.log(`The person is an adult and age is above 18`);  
} 
else if(age==18){
    console.log(`The person is minor`);
}

else {
    console.log(`The person is minor`);
}

//multiple conditional statement
if(age>18 && gender=='male'){
    console.log(`The person is an adult and a male`);
}
else if(age>18 && gender=='female'){
    console.log(`The perosn is an adult and female`)
}
else{
    console.log(`The person is minor`);
}

let age1 = 17;
let student = "yes";

if (age1 >= 18 || student == "yes") {
    console.log(`The person is eligible`);
}
else {
    console.log(`The person is not eligible`);
}


//boolean
let agree= true;
if(agree){
    console.log('she agreed');
}
else{
    console.log('Reconsider the decision');

}
//Ternary operator
(agree)?console.log('I agree'):console.log('I disagree');

//control statements or loops
//for loop--------print nummbers 1  to 10
for (let i=0; i < 10; i++){
    console.log(i+1);
}

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


//for of loop
//  array
let fruits=['grape','apple','pineapple','orange'];
for(let item of fruits){
    console.log(item);
}
//string

let str='javascript'
for(let item of str){
    console.log(item);
}

//for in loop
// mostly iterate the properties of item
for(let key in person1){
    console.log(key);
}

for(let key in person1){
    console.log(person1[key]);
}


//while loop
let ind=0;
while(ind<10){
    console.log(ind+1);;
    ind++;
}

//do while loop
let a=1;
do{
   console.log(a);
   a++;

}while(a<=200);





