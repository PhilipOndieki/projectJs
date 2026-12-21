// report.mjs prints the report.
import payments from "./data.mjs";
import { describePayment, sumAll, average } from "./helper.mjs";

console.log("Third Payment summary: ");
console.log(describePayment(payments[2]));

console.log("First Payment summary: ");
console.log(describePayment(payments[0]));
const amounts = payments.map(p => p.amount);
console.log(amounts)

console.log("Sum of all amounts: ")
console.log(sumAll(...amounts));

console.log("Sum of an empty array: ")
console.log(sumAll());

console.log("Sum of 5: ")
console.log(sumAll(5));

console.log(average("Rent", ...amounts));
console.log(average("Empty"));

