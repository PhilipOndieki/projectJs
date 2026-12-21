// in real world we will encounter combining of arrays and objects

const employees = [
    {
        id : 1,
        name: "Philip",
        department: "It",
        salary: 60000,
    },
    {
        id: 2,
        name: "Daniel",
        department: "Finance",
        salary: 45000,
    },
    {
        id: 3,
        name: "Mary",
        department: "It",
        salary: 70000,
    }
]

console.log(employees[2].name);

// Finding all IT employees
const itEmployees = employees.filter(function(employee){
    return employee.department === "It";
})

console.log(itEmployees);

// calculating total salaries
const totalSalaries = employees.reduce(function(total, person){
    return total + person.salary;
},0);

console.log(totalSalaries);

