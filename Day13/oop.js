//object oriented programming in javascript

//classes- is ablueprint used to crete object with comman properties and methods

class ClassName{
    constructor(){
        //initialize properties
    }
    methodName(){
        //behaviour
    }
}

class Student {
    constructor(name, age){
        this.name =name;
        this.age =age;

    }
    introduce(){
        console.log(`I am ${this.name}`);
    }
}
const s1 = new Student ("Rahul", 22);
const s2 = new Student ("Amit", 24)

s1.introduce();
s2.introduce();

//contructor

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}

const emp = new Employee("Rahul", 50000);

console.log(emp.name);   // Rahul
console.log(emp.salary); // 50000