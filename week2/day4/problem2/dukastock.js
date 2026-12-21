"use strict";

const items = [
    { sku: "S1", name: "Sugar", price: 180, stock: 20, supplier: { name: "Mumias", phone: "0722000001" }, labels: ["food", "bulk"] },
    { sku: "M1", name: "Maize flour", price: 150, stock: 0, discount: 10, supplier: { name: "Unga", phone: "0722000002" }, labels: ["food"] },
    { sku: "P1", name: "Soap", price: 95, stock: 40, discount: 20, supplier: { name: "Bidco", phone: "0722000003" }, labels: ["home"] },
    { sku: "T1", name: "Tea leaves", price: 120, stock: 15, discount: 5, supplier: { name: "Ketepa", phone: "0722000004" }, labels: ["food", "hot"] },
    { sku: "B1", name: "Broom", price: 250, stock: 8, supplier: { name: "Kenbro", phone: "0722000005" }, labels: ["home"] },
];

// Stage 1: Take keys out of objects
// From items[0], take name and price.
const { name: name1, price: price1 } = items[0];

console.log("Name and price of the first item: ");
console.log(name1, price1);

// From items[1], take the supplier name. Name the variable supplierName.
const { supplier: { name: supplierName } } = items[1];

console.log("Name of the supplier: ");
console.log(supplierName);

// From items[0], take discount with the default 0.
const { discount : discount1 = 0 } = items[0];

console.log("Discount of the first item: ");
console.log(discount1);

// Stage 2: Take items out of arrays
// From items, take the first and third item. Skip the second. Print their sku values.

const [first, , third, ] = items;

console.log("Print the sku of the first and the third items: ");
console.log( first.sku, third.sku);

// From items[0].labels, take the first label into firstLabel. Put the other labels in otherLabels.

const [ firstLabel, ...otherLabels ] = items[0].labels;

console.log("Other Labels: ");
console.log(firstLabel , otherLabels);

// Swap these two variables with no third variable:
let left = "left";
let right = "right";

[left, right] = [right, left];
console.log("Left and right switch: ");
console.log(left, right);

// Stage 3: Destructure in the parameter list
// Write describeItem. It returns S1 Sugar: KES 180 (discount 0%). The default discount is 0.

const describeItem = ({sku, name, price, discount = 0}) => `${sku} ${name}: KES ${price} (discount ${discount}%)`;

// Write finalPrice. It returns the price after the discount. The formula is price - (price * discount) / 100.
const finalPrice = (item) => {
    const { price, discount = 0 } = item;
    return price - (price * discount) / 100;
};

console.log("Print the first item: ");
console.log(describeItem(items[0]));

console.log("Print the third item: ");
console.log(describeItem(items[2]));

console.log(finalPrice(items[0]));
console.log(finalPrice(items[2]));
console.log(finalPrice(items[3]));

// Stage 4: Spread
// restock(item, quantity) returns a copy of the item. The stock is the old stock plus the quantity.

const restock = (item, quantity) => ({  ...item, stock: item.stock + quantity});

console.log("Restock items: ");
console.log(restock(items[1], 12).stock);

console.log("The original stock: ");
console.log(items[1].stock);


console.log(restock(items[0], 12).sku);

// addLabel(item, label) returns a copy of the item. The label is added at the end of labels.
const addLabel = (item, label) => ({ ...item, labels: [...item.labels, label] });

console.log("Add label sale: ");
console.log(addLabel(items[0], "sale").labels);

console.log("The original label: ");
console.log(items[0].labels);

console.log(addLabel(items[0], "sale").sku);

// addItem(list, item) returns a new array with the item at the end.
const addItem = (list, item) => [...list, item];

const newList = addItem(items, { sku: "X1", name: "Salt", price: 40, stock: 100, supplier: { name: "Kensalt", phone: "0722000006" }, labels: [] });
console.log("The new list: ");
console.log(newList);

console.log("The length of the new list: ");
console.log(newList.length);

console.log("The original length of itms: ");
console.log(items.length);

console.log("Check if the new list equals to the old list: ");
console.log(newList.length === items.length);

// Find the highest price. Use Math.max and spread. First make the prices with map.
const allPrices = items.map(item => item.price);
const highestPrice = Math.max(...allPrices);

console.log("Highest Price: ");
console.log(highestPrice);

// Join the labels of items[0] and items[3] into one array.
const firstItemLabels = items[0].labels;
const thirdItemLabels = items[3].labels;

const allLabels = [...firstItemLabels, ...thirdItemLabels];
console.log(allLabels);

// Stage 5: Rest
const stocks = items.map(item => item.stock);
const prices = items.map(item => item.price);

// sumAll(...numbers) adds any count of numbers.

const sumAll = (...numbers) => numbers.reduce((total, number) => total + number, 0);

// average(label, ...numbers) returns text like Price: 159.00. With no numbers, 
// it returns Sales:0.00 for the label "Sales". This must work for any label.

const average = (label, ...numbers) => {
    if ( sumAll(...numbers) === 0){
        return `${label}: 0.00`;
    }

    const average = sumAll(...numbers)/ numbers.length;
    return `${label}: ${average}`;
};

// cheapest(...prices) returns the lowest price. With no arguments, it returns null.
const cheapest = (...prices) => {
    if (Math.min(...prices) === Infinity){
        return null
    }

    return Math.min(...prices)
};

// withoutPhone(item) returns a copy of the item without supplier.phone. Use rest in destructuring. Do not use delete.
const withoutPhone = (item) => {
    const { supplier: { phone, ...safeSupplier} } = item;
    return { ...item, supplier: safeSupplier};
};


console.log("Sum of all stocks ");
console.log(sumAll(...stocks));

console.log("Sum of an empy array: ");
console.log(sumAll());

console.log("Sum of 7: ");
console.log(sumAll(7));

console.log("Average prices of prices");
console.log(average("Price", ...prices));
console.log("Average sales of labels sales: ");
console.log(average("Sales"));

console.log("Cheapest price: ");
console.log(cheapest(...prices));

console.log ("Cheapest price in empty array: ");
console.log(cheapest());

console.log(withoutPhone(items[4]).supplier);
console.log(withoutPhone(items[4]).sku);
console.log("phone" in items[4].supplier);

