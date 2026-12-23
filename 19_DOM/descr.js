let person = {
    firstName: "John",
    lastName: "Doe",

}
/*
дескрипторы:
value значение свойства
writable можно ли менять значение свойства
enumerable видно ли свойство при перечислении
configurable можно ли удалять и перенастраивать свойство
 */

console.log(Object.getOwnPropertyDescriptor(person, "firstName"));
// Object.defineProperty(person, "age", {
//     value: 5,
//     writable: true,
//     enumerable: true,
//     configurable: true
// })
person.age = 5;
console.log(person);


console.log(Object.defineProperty(person, "firstName",{
    writable :false
}));
person.firstName = "Another Name";
console.log(person);
console.log(Object.defineProperty(person, "password",{
    value:"password",
    enumerable:false,

}));
console.log(person);
console.log("password"===person.password);
// Object.preventExtensions(person);//запрещает добавлять новые поля
Object.seal(person); //запрещает добавлять и удалять поля
Object.freeze(person);//запрещает добавлять, удалять и изменять поля
person.login = "person1"

console.log(person);