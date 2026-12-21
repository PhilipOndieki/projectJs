// Used to find the first element that satisfies a condition 

const employees = [
    { name : "Philip", salary: 60000 },
    { name: "Sally", salary: 40000 },
    { name: "Mary", salary: 70000 }
]

const employee = employees.find(function(person){
    return person.name === "Mary";
})

console.log(employee);