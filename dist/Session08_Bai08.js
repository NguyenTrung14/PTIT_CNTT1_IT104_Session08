"use strict";
(() => {
    function partialUpdate(obj, updates) {
        return { ...obj, ...updates };
    }
    const user = { name: "Trung", age: 21, city: "Hanoi" };
    const updatedUser = partialUpdate(user, { age: 22 });
    console.log(updatedUser);
})();
