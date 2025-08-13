(()=>{

    function partialUpdate<T>(obj: T, updates: Partial<T>): T {
    return { ...obj, ...updates };
}

const user = { name: "Trung", age: 21, city: "Hanoi" };
const updatedUser = partialUpdate(user, { age: 22 });
console.log(updatedUser);

})();