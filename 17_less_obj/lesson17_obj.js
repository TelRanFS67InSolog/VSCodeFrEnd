const arr = [1, 2, 3, 4]
const person = {
    first_name: 'John',
    lastName: 'Doe',
    age: 25,
    111: 123,
    fullName() {
        return `${this.first_name} ${this.lastName}`;
    }
}
console.log(person);
console.log(person.fullName())
let person_strange = ['John', 'Doe', 27];


const person1 = {
    first_name: 'Bob',
    lastName: 'Smith',
    age: 30,


    fullName() {
        return `${this.first_name} ${this.lastName}`;
    }
}
console.log(person1.fullName());
function printField(object){
    console.log(Reflect.ownKeys(object));
    console.log(Object.keys(object));
}
printField(person);


person.email = "john@xxx.com"
console.log(person)
delete person[111]
console.log(person)
function Person(first_name, last_name, age){
    this.first_name = first_name;
    this.last_name = last_name;
    this.age = age;
    // this.sayHello = function (){
    //     console.log(`Hello ${this.first_name} ${this.last_name}`);
    // }
}
const p1 = new Person("John", "Doe", 30);
const p2 = new Person("Bob", "Smith", 20);
console.log(p1);
console.log(p2);
const p3 = Person("None1", "Last1", 300);
console.log(p3)


Person.prototype.sayHello = function () {
    console.log(`Hello ${this.first_name} ${this.last_name}`);
}
p1.sayHello();
p2.sayHello();
console.log(p1.email);
Person.prototype.email = "ss@ss.com"
p1.email = "john@ss.com"
console.log(p1.email);
console.log(Object.hasOwn(p2, 'email'));
console.log(Object.hasOwn(p2, 'sayHello'));
console.log(Object.hasOwn(p2, 'first_name'));
console.log("sayHello" in p2);
console.log("email" in p2);
console.log("phone" in p2);


