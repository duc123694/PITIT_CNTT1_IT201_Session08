const merge = <T , U>(obj1: T ,obj2: U): T & U => {
    return { ...obj1,...obj2};
}
const person = {name:"Nam",age:21};
const job = {title:"DV",salary:2000};
const meged = merge(person,job);
console.log(meged);
