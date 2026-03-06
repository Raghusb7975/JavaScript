console.log("hello world");

let c={
    name:"jesic",
    role:"Data Scientist",
    exp:9,
}
let c1={
    name:"jessica",
    role:"Production",
    exp:2,
}

console.log(c);
console.log({...c, ...c1});