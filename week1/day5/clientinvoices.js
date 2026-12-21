"use strict";

const MONTH = 30;
const TWO_MONTHS = 60;
const LOW_RATE = 2 / 100;
const MID_RATE = 5 / 100;
const HIGH_RATE = 10 / 100;

const invoices = [
    { id: "INV-001", client: "Mama Lucy Bakery", amount: 45000, paid: 45000, daysOverdue: 0 },
    { id: "INV-002", client: "Kamau Hardware", amount: 80000, paid: 30000, daysOverdue: 12 },
    { id: "INV-003", client: "Zawadi Salon", amount: 25000, paid: 0, daysOverdue: 35 },
    { id: "INV-004", client: "Tembo Logistics", amount: 120000, paid: 60000, daysOverdue: 0 },
    { id: "INV-005", client: "Neema School", amount: 60000, paid: 60000, daysOverdue: 0 },
    { id: "INV-006", client: "Pwani Cafe", amount: 35000, paid: 5000, daysOverdue: 70 },
    // { id: "INV-007", client: "Dualscope engineering", amount: 10000, paid: 10000, daysOverdue: 40 },
];

// Part 1: arrow functions
console.log("Part1: ")
// getBalance(invoice) returns amount minus paid.
console.log("Balance: ");
const getBalance = (invoice) => invoice.amount - invoice.paid;
console.log(getBalance(invoices[1]));

// isPaid(invoice) returns true or false. Use the function above inside it.
console.log("Is Paid: (true/false)");
const isPaid = (invoice) => getBalance(invoice) <= 0;
console.log(isPaid(invoices[0]));
console.log(isPaid(invoices[1]));

// getLateFee(invoice) returns the late fee. Use the balance and these rules:
console.log("Late fees: ");
const getLateFee = (invoice) => {
    if (isPaid(invoice)){
        return 0;
    }

    if (invoice.daysOverdue === 0){
        return 0;
    } else if (invoice.daysOverdue <= MONTH){
        return LOW_RATE * getBalance(invoice);
    } else if (invoice.daysOverdue <= TWO_MONTHS){
        return MID_RATE * getBalance(invoice);
    } else {
        return HIGH_RATE * getBalance(invoice);
    }
};
console.log(getLateFee(invoices[1]));
console.log(getLateFee(invoices[2]));
console.log(getLateFee(invoices[5]));
console.log(getLateFee(invoices[3]));
// console.log(getLateFee(invoices[6]));

// getStatus(invoice) returns one of four texts. Check in this order:
// Paid if the balance is 0. Critical if more than 60 days overdue. Overdue if more than 0 days overdue. Pending for the rest.
console.log("Get Status: ");
const getStatus = (invoice) => {
    if (isPaid(invoice)){
        return "Paid";
    } else if (invoice.daysOverdue > TWO_MONTHS){
        return "Critical";
    } else if (invoice.daysOverdue > 0){
        return "Overdue";
    } else {
        return "Pending";
    }
};
console.log(getStatus(invoices[3]));
console.log(getStatus(invoices[5]));

// Part 2: write your own callback function
console.log("Part2:");
// Write countMatching(list, callback). It goes through the list and counts the items where callback(item) returns true. Return the count.
console.log("Count Matching: ");
const countMatching = (list, callback) => {
    let count = 0;
    for (let i = 0; i < list.length; i++){
        if (callback(list[i])){
            count++;
        }
    }
    return count;

};
console.log(countMatching(invoices, isPaid));
console.log(countMatching(invoices, invoice => invoice.daysOverdue > 30));

// Part 3: array methods with arrow functions
console.log("Part3: ");
console.log("Invoices List: ");
invoices.forEach((invoice) => console.log(`${invoice.id} | ${invoice.client} | ${getStatus(invoice)}`));

// filter: overdueInvoices has the invoices with a balance above 0 and more than 0 days overdue.
const overdueInvoices = invoices.filter(invoice => getBalance(invoice) > 0 && invoice.daysOverdue > 0);
console.log("Overdue invoices: ");
console.log(overdueInvoices);

// map: report is an array of new objects. Each object has id, client, balance, lateFee, amountDue and status.
//  amountDue is the balance plus the late fee. Use your functions inside the callback.
console.log("Report: ")
const report = invoices.map(invoice => {
    const balance = getBalance(invoice);
    const lateFee = getLateFee(invoice);
    const amountDue = balance + lateFee;
    return {
        id : invoice.id,
        client : invoice.client,
        balance : balance,
        lateFee : lateFee,
        amountDue : amountDue,
        status : getStatus(invoice),
    }
});
console.log(report);

// Reduce 
// Total Billed
const totalBilled = invoices.reduce((total, invoice) => total + invoice.amount, 0);
console.log(`Total Billed: ${totalBilled}`);

// totalPaid
const totalPaid = invoices.reduce((total, invoice) => total + invoice.paid, 0);
console.log(`Total Paid: ${totalPaid}`);

// totalLateFees
const totalLateFees = invoices.reduce((total, invoice) => total + getLateFee(invoice), 0);
console.log(`Total Latefee: ${totalLateFees}`);

// totalDue
const totalDue = report.reduce((total, invoice) => total + invoice.amountDue, 0);
console.log(`Total Due: ${totalDue}`);

// largestDue
// reduce returning an object: largestDue is the whole invoice object with the largest amount due.
console.log("Largest amount Due: ")
const largestDue = report.reduce((largest, invoice) => {
    if (invoice.amountDue > largest.amountDue){
        return invoice;
    }
    return largest;
});
console.log(largestDue);

// the first invoice with the status Critical
console.log("The first invoice with status Critical: ")
const firstCritical = invoices.find(invoice => getStatus(invoice) === "Critical");
console.log(firstCritical);

// One chain: an array of the client names of the overdue invoices. Use filter and map.
console.log("Overdue clients: ")
const overdueClients = overdueInvoices.map(invoice => invoice.client );
console.log(overdueClients);

// Part 4:
console.log("Part 4:");
// This is how the real code is written. Part 2 and 3 is practice. N/B the variables used above are shadowed in the summarise function but are still kept for the purpose of showing the build up. 
// Write summarise(invoiceList). It returns an object. It does not print. The object has:
// totalBilled, totalPaid, totalLateFees, totalDue
// collectionRate: total paid divided by total billed, as a percentage with 2 decimals
// overdueCount
// largestDueClient: the client name

const summarise = (invoiceList => {
    const totalBilled = invoiceList.reduce((total, invoice) => total + invoice.amount, 0);
    const totalPaid = invoiceList.reduce((total, invoice) => total + invoice.paid, 0);
    const totalLateFees = invoiceList.reduce((total, invoice) => total + getLateFee(invoice), 0);
    const totalBalance = invoiceList.reduce((total, invoice) => total + getBalance(invoice), 0);
    const totalDue = totalLateFees + totalBalance;
    const collectionRate = (totalPaid / totalBilled) * 100;

    // an array with amountDue created in the function. 
    const report = invoiceList.map(invoice => {
    const balance = getBalance(invoice);
    const lateFee = getLateFee(invoice);
    const amountDue = balance + lateFee;
        return {
            id : invoice.id,
            client : invoice.client,
            balance : balance,
            lateFee : lateFee,
            amountDue : amountDue,
        }
    });

    const largestDueClient = report.reduce((largest, invoice) => {
        if (invoice.amountDue > largest.amountDue){
            return invoice;
        }
        return largest;
    }).client;

    return {
        totalBilled : totalBilled,
        totalPaid : totalPaid,
        totalLateFees : totalLateFees,
        totalDue : totalDue,
        collectionRate: collectionRate.toFixed(2),
        largestDueClient: largestDueClient,

    }
});
console.log("Invoices Summary: ");
console.log(summarise(invoices));
console.log("Overdue invoices summary: ");
console.log(summarise(overdueInvoices));
console.log(`Check 1: ${totalDue === totalBilled - totalPaid + totalLateFees} `);
console.log(`Check 2: ${report.length === invoices.length}`);
console.log(`Check 4: ${invoices.length}`);