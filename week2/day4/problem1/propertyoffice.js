"use strict";

const payments = [
    { id: 1, tenant: { name: "Wanjiru", unit: "A1", phone: "0711000001" }, amount: 15000, method: "M-Pesa", tags: ["rent", "on-time"] },
    { id: 2, tenant: { name: "Otieno", unit: "B2", phone: "0711000002" }, amount: 12000, method: "Cash", tags: ["rent"] },
    { id: 3, tenant: { name: "Kamau", unit: "A3", phone: "0711000003" }, amount: 15000, tags: ["rent", "late"] },
    { id: 4, tenant: { name: "Achieng", unit: "C1", phone: "0711000004" }, amount: 5000, method: "M-Pesa", tags: ["deposit"] },
    { id: 5, tenant: { name: "Mwangi", unit: "B1", phone: "0711000005" }, amount: 12000, method: "Bank", tags: ["rent", "late"] },
    { id: 6, tenant: { name: "Njeri", unit: "A2", phone: "0711000006" }, amount: 8000, tags: ["water"] },
];

const tagsBefore = [...payments[0].tags];
const lengthBefore = payments.length;


// Stage 1: Object destructuring
// Take id and amount from payments[0].
const { id, amount } = payments[0];

console.log("Id and amount from payments[0]: ");
console.log(id, amount);

// Take name and unit from payments[1]. They are inside tenant. Use one destructuring line.
const { tenant: { name: name2, unit } } = payments[1];

console.log("Name and unit from second payment: ");
console.log(name2, unit);

// Take method from payments[2]. Rename it to paymentMethod. Give it the default "Unknown".
const { method: paymentMethod = "Unknown" } = payments[2];

console.log("Payment 3 method: ");
console.log(paymentMethod);

// Stage 2: Array destructuring
// Take the first two payments from payments into first and second. Print their ids.
const [ first, second ] = payments;

console.log("Id of payment 1: ");
console.log(first.id);

console.log("Id of payment 2: ");
console.log(second.id);

// Take only the third payment. Skip the first two. Print the tenant name.
const [ ,, { tenant: { name : name3 } } ] = payments;

console.log("Tenant Name of the third payment: ");
console.log(name3);

// Take the tags of payments[0]. Put the first tag in firstTag. Put all other tags in otherTags.
const { tags: [firstTag, ...otherTags] }  = payments[0];

console.log("First Tag: ");
console.log(firstTag);

console.log("Other tags: ");
console.log(otherTags);

// Swap two variables without a third variable:
let a = "Cash";
let b = "M-Pesa";
// swap here, then print a and b
[a, b] = [b, a];

console.log(a, b);

// Stage 3: Destructuring in parameters
// Write describePayment. Destructure in the parameter list. Do not use a name for the whole payment.

const describePayment = ( { id, tenant: {name: currentName, unit}, amount, method = "Unknown"} ) => {
    return `#${id} ${currentName} (${unit}) paid ${amount} by ${method}`;
};

console.log("Third Payment summary: ");
console.log(describePayment(payments[2]));

console.log("First Payment summary: ");
console.log(describePayment(payments[0]));

// Stage 4: Spread
// Write these functions. Each one returns a new value.
// addPayment(list, payment) returns a new array with the payment at the end.
const addPayment = (list, payment) => [...list, payment];


// withMethod(payment, method) returns a copy of the payment with a new method.
const withMethod = (payment, method) => ({...payment, method});


console.log("Calling function with Method and accessing the method: ");
console.log(withMethod(payments[2], "Cash").method);

console.log("Check the original method: ");
console.log(payments[2].method);

// markLate(payment) returns a copy of the payment. The copy has the tag "late" added at the end of tags.
const markLate = (payment) => ( {...payment, tags: [...payment.tags, "late"] } );

console.log("Late tag added to the first payment: ");
console.log(markLate(payments[0]).tags);

console.log("The original first tag: ");
console.log(payments[0].tags);

// Join the tags of payments[0] and payments[1] into one array with spread.
const tags1 = payments[0].tags;
const tags2 = payments[1].tags;

const allTags = [...tags1, ...tags2];
console.log("Joined array of first and second payment: ");
console.log(allTags);

// Find the largest amount. Use Math.max with spread.
const highest = Math.max(...payments.map(payment => payment.amount));

console.log("Highest Amount: ");
console.log(highest);

// Stage 5: Rest
// Write sumAll(...numbers). It adds any count of numbers.
const sumAll = (...numbers) => numbers.reduce((total, number) => total + number, 0);

// Write average(label, ...numbers). It returns text like Rent: 11166.67. With no numbers, it returns Empty: 0.00 (for label "Empty").
const average = (label, ...numbers) => {
    if (label === 0){
        return "Empty: 0.00";
    }

    const total = numbers.reduce((total, number) => total + number, 0);
    const average = total / numbers.length;
    return (`${label}: ${average.toFixed(2)}`);
};

// Write toPublic(payment). It returns a copy of the payment without tenant.phone. Use rest inside destructuring. Do not use delete.
const toPublic = (payment) => {
    const  { tenant: {phone, ...safeTenant} }  =  payment;
    return { ...payment, tenant: safeTenant };
};

const amounts = payments.map(p => p.amount);
console.log(amounts);

console.log("Sum of all amounts: ");
console.log(sumAll(...amounts));

console.log("Sum of an empty array: ");
console.log(sumAll());

console.log("Sum of 5: ");
console.log(sumAll(5));

console.log("Check the average of the rent: ");
console.log(average("Rent", ...amounts));

console.log("Check and empty array: ");
console.log(average("Empty"));

console.log("Check what is displayed in public: ");
console.log(toPublic(payments[0]).tenant);

console.log("Check if the phone is still in the original payment list: ")
console.log("phone" in payments[0].tenant);

// Stage 8: Checks

// Check 1: markLate does not change the original, and the copy keeps the other keys.
const late = markLate(payments[0]);

console.log("Check 1a: original tags unchanged");
console.log(payments[0].tags.length === tagsBefore.length && payments[0].tags.every((tag, index) => tag === tagsBefore[index]));

console.log("Check 1b: copy keeps id, tenant and amount");
console.log(late.id === payments[0].id && late.tenant === payments[0].tenant && late.amount === payments[0].amount);

console.log("Check 1c: copy has the new tag at the end");
console.log(late.tags[late.tags.length - 1] === "late" && late.tags.length === tagsBefore.length + 1);

// Check 2: addPayment builds a new list.
const newList = addPayment(payments, { id: 7, tenant: { name: "Ruto", unit: "C2", phone: "0711000007" }, amount: 9000, tags: [] });

console.log("Check 2: new length 7, old length 6, not the same list");
console.log(newList.length === lengthBefore + 1 && payments.length === lengthBefore && newList !== payments);

// Check 3: toPublic removes the phone from the copy only.
const publicPayment = toPublic(payments[0]);

console.log("Check 3: new tenant has no phone, original tenant has phone");
console.log(!("phone" in publicPayment.tenant) && "phone" in payments[0].tenant);

// Check 4: two routes to the same total.
const totalByReduce = payments.reduce((total, payment) => total + payment.amount, 0);

console.log("Check 4: sumAll equals the reduce total");
console.log(sumAll(...amounts) === totalByReduce);