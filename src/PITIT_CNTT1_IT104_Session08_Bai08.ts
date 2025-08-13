function updateInF<T>(obj:T,update:Partial<T>):T{
    return { ...obj, ...update};
}
console.log(updateInF(
    {name:'A',age:11,job:"DV"},
    {age:19}
));
