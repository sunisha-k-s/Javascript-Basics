//reference datatypes
//---------------------------------------
//Array heterotype
let array1=[1,2,3,4,5,'red','blue','green'];
console.log(array1);
console.log(array1.length);
console.log(array1[6]);

array1.push('black');
console.log(array1);

array1.pop();
console.log(array1);

array1.unshift('pink');
console.log(array1);

array1.shift();
console.log(array1);

let array2=array1.slice(2,6);
console.log(array2);

array1.splice(2,3,'orange','purple');
console.log(array1);

//objects
let person={
    firstName:'Maya',
    age:24,
    place:'Kochi'
}
console.log(person);
console.log(person.age);
console.log(person['age']);

let animal = {
    name: 'Dog',
    age: 3,
    color: 'Brown',
    place: 'Kerala'
}
console.log(animal);

let student={
    firstName:'Sunisha',
    branch:'computer science',
    age:24,
    place:'Tvm'
}
console.log(student);

let student1=new Object();
student1.firstName='Rahul';
student1.age=27;
console.log(student1);


//ES6 ----Classes

class Car{
    constructor(brand,model,year){
        this.brand=brand;
        this.model=model;
        this.year=year;
    }
}
let obj_Car1=new Car('BMW','X5',2020);
console.log(obj_Car1);

let obj_Car2=new Car('Porche','X6',2019);
console.log(obj_Car2);

let obj_Car3 = new Car('Hyundai', 'Creta', 2023);
console.log(obj_Car3);

let obj_Car4 = new Car('Tata', 'Nexon', 2024);
console.log(obj_Car4);

//Array of objects
let students=[{firstName:'Alice',age:20},{firstName:'Bob',age:22},{firstName:'Aparna',age:20},{firstName:'Anagha',age:19}]
console.log(students[1].age);
console.log(students[1].firstName);

//object inside object
let persons={
    address:{
        street:'thampanoor',
        city:'Trivandrum',
        state:'Kerala'
    }
};
console.log(persons);
console.log(persons.address.city);

//functions
function addNum(a,b){
    var sum=a+b;
   // console.log(`sum of two numbers is ${sum}`);// template literal;
    return sum;

}
var result=addNum(22,45);
console.log(`sum of two numbers is ${result}`);


function mulNum(a,b){
    var mul=a*b;
       return mul;

}
var result=mulNum(22,45);
console.log(`mul of two numbers is ${result}`);

//Arrow function---Es6
let addnum=(a,b)=>{
    return a+b;
}
 result=addnum(22,45);
console.log(`sum of two numbers is ${result}`);

// Arrow function
let number=[1,2,3,4,5];
number.forEach((item,ind,arr3)=>{    
    arr3[ind]=item>2;//item represent your element;

})
console.log(number);

//Object methods
let person2={
    firstName:'krishna',
    lastName:'menon',
    fullName:()=>{

        return person2.firstName + " " + person2.lastName;
        
    }
}
console.log(person2.fullName());

//Array ES6 methods(forEach)
let numbers=[1,2,3,4,5];
numbers.forEach(function(item,ind,arr3){


})

//filter function ;   for each=each element ne iterate,alter OG array ;
let ages=[12,15,18,20,25];
let adult=ages.filter((age)=>{
    return age>=18;

})
console.log(adult);
console.log(ages);
//Array destructuring
let[x,y,z]=[,,20];
console.log(x);
console.log(y);
console.log(z);

//Array spread operator
let arr4=[1,2,3];
let arr5=[...arr4,40,45,50];
//let arr6=[...arr4,...arr5];
console.log(arr5);

let arr8=[1,2,3];
let[a,b,c,d]=[...arr8,10];
console.log(a,b,c,d);
