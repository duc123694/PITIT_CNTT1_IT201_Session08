function findFirst<T extends number>(arr:T[]):T | undefined {
    return arr.find(item => item % 2 === 0);
}
console.log(findFirst([1,3,5,8,11]));
