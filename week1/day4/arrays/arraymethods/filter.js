// used to select an element that satisfies the condition

const salaries = [20000, 30000, 40000, 50000, 60000];
const highSalaries = salaries.filter(function(salary){
    return salary >= 50000;
})

console.log(highSalaries);