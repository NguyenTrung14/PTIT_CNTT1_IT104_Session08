"use strict";
(() => {
    function flatten(arr) {
        return arr.reduce((acc, cur) => acc.concat(cur), []);
    }
})();
