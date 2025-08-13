(()=>{

    function findFirstEven<T extends number>(arr:T[]): T|undefined{
        return arr.find(n=> n%2===0);
    }


    console.log(findFirstEven([1,3,5,7,6,9,12]));
    
})()