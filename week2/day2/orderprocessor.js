"use strict";

const orders = [
    { id: "ORD-101", customer: "Wanjiru", items: 3, total: 4500, status: "delivered" },
    { id: "ORD-102", customer: "Brian", items: 1, total: 1200, status: "pending" },
    { id: "ORD-103", customer: "Amina", items: 5, total: 9800, status: "pending" },
    { id: "ORD-104", customer: "Peter", items: 2, total: 2600, status: "cancelled" },
    { id: "ORD-105", customer: "Wanjiru", items: 4, total: 7300, status: "delivered" },
    { id: "ORD-106", customer: "Faith", items: 1, total: 800, status: "pending" },
];
const originalLength = orders.length;

// Part 1: write your own higher-order function

const processOrders = (list, callback) => {
    list.forEach(order => callback(order));
};

// Write a callback printOrder(order). It prints ORD-101: Wanjiru, KSh 4500.
console.log("Print orders: ");
const printOrder = (order) => console.log(`${order.id}: ${order.customer}, KSh ${order.total}`);
processOrders(orders, printOrder);

// Call processOrders again with an inline arrow function. It prints only the id of each order with a total of 5000 or more.
console.log("Id of each order with a total of 5000 or more: ");
processOrders(orders, order => {
    if (order.total >= 5000){
        console.log(order.id);
    }
});


// Part 2: a callback that returns a value
const sumBy = (list, getValue) => list.reduce((total, item) => total + getValue(item), 0);

console.log("Total orders: ");
console.log(sumBy(orders, order => order.total));

console.log("Total items: ");
console.log(sumBy(orders, order => order.items));

console.log("Empty array: ");
console.log(sumBy([], order => order.total));

// Part 3: functions that return functions
const createStatusFilter = (status) => order => order.status === status; 

const createMinTotalFilter = (min) => order => order.total >= min;

console.log("Orders whose status are pending: ");
const pendingOrders = orders.filter(createStatusFilter("pending"));
console.log(pendingOrders.map(order => order.id));

console.log("Big orders: ");
const bigOrders = orders.filter(createMinTotalFilter(5000));
console.log(bigOrders.map(order => order.id));

console.log("Pending Big Orders: ");
const pendingBigOrders = orders
    .filter(createStatusFilter("pending"))
    .filter(createMinTotalFilter(5000));

console.log(pendingBigOrders.map(order => order.id));

// Part 4: a function with two callbacks
const report = (list, filterFn, formatFn) => list.filter(filterFn).map(formatFn);

const deliveredOrders = report(orders, createStatusFilter("delivered"), order => `${order.id} (${order.customer})`);

console.log("Delivered orders: ")
console.log(deliveredOrders);

const ordersMinimum100000 = report(orders, createMinTotalFilter(100000), order => order.id);

console.log("Order id whose total amount is a minimum of 100000: ");
console.log(ordersMinimum100000);

// Check 1: the total of the delivered orders, plus the pending orders, plus the cancelled orders, equals the total of all orders. Use sumBy and createStatusFilter for each group.
const deliveredTotal = sumBy(orders.filter(createStatusFilter("delivered")), order => order.total);
const pendingTotal = sumBy(orders.filter(createStatusFilter("pending")), order => order.total);
const cancelledTotal = sumBy(orders.filter(createStatusFilter("cancelled")), order => order.total);

const groupsTotal = deliveredTotal + pendingTotal + cancelledTotal;
const allTotal = sumBy(orders, order => order.total);

console.log(`Check 1: ${groupsTotal === allTotal}`);

// Check 2: the number of orders in the three groups adds up to orders.length.
const lengthDelivered = orders.filter(createStatusFilter("delivered")).length;
const lengthPending = orders.filter(createStatusFilter("pending")).length;
const lengthCancelled = orders.filter(createStatusFilter("cancelled")).length;

const lengthTotal = lengthDelivered + lengthPending + lengthCancelled;
console.log(`Check 2: ${lengthTotal === orders.length}`);

// Check 3: orders.length is still 6 after all your calls.
console.log(`Check 3: ${orders.length === originalLength}`);

// Check 4: call createStatusFilter("pending") and createStatusFilter("delivered"). Use both. Each must keep its own status. 
// Print true or false. This proves two closures do not affect each other.

const isPending = createStatusFilter("pending");
const isDelivered = createStatusFilter("delivered");

const check4 =
    isPending(orders[1]) === true &&
    isDelivered(orders[1]) === false &&
    isDelivered(orders[0]) === true &&
    isPending(orders[0]) === false;

console.log(`Check 4: ${check4}`);
