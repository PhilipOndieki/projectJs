// arrays store ordered values 

const employees = ["Philip", "Sally", "James", "John"];

console.log(employees[4]);

// .length property tells you how many values an array contains
console.log(employees.length);


// adding and removing elements
// push adds an element at the end

employees.push("Mary");
console.log(employees);

// Pop() removes the last element
employees.pop();
console.log(employees)

// unshift() adds an element at the beginning 
employees.unshift("Dan")
console.log(employees);

// shift() removes the first element
employees.shift();
console.log(employees);

