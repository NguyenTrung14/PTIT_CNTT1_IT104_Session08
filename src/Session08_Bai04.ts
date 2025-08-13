(()=>{

const merge=<T,U>(a: T,b: U): T&U=>{
    return {...a,...b};
}
const a = {name: "NVA", age: 20}
const b = {company: "RkEdu", banner: "admin"}
console.log(merge(a, b))

})();