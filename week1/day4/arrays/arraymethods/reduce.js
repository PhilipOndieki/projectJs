// reduce() combines all elements into one result e.g calculating total salary

const salaries = [30000, 40000, 50000];
const totalSalaries = salaries.reduce(function(total, salary){
    return total + salary;
}, 0)

console.log(totalSalaries);