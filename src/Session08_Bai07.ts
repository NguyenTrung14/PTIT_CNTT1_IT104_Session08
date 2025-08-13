(()=>{
function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((acc, cur) => acc.concat(cur), []);
}
})();