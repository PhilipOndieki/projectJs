// map() is used to create a new array by transforming each element. 

const salaries = [20000, 30000, 40000];

const increasedSalaries = salaries.map(function(salary){
    return salary + 5000;
})

console.log(increasedSalaries);