"use strict";
const products = [
    { name: "Notebook", price: 150, stock: 40, category: "stationery" },
    { name: "Pen", price: 30, stock: 200, category: "stationery" },
    { name: "Backpack", price: 1800, stock: 12, category: "bags" },
    { name: "Lunch box", price: 650, stock: 0, category: "kitchen" },
    { name: "Water bottle", price: 450, stock: 25, category: "kitchen" },
    { name: "Calculator", price: 1200, stock: 0, category: "stationery" },
];

const originalFirstProductPrice = products[0].price;
const originalLength = products.length;

// Stage 1: a normal function
// Write isCheap(product). It returns true if the price is 500 or less.
const isCheap = product => product.price <= 500;

console.log("Check if item 1 is not priced above 500: ");
console.log(isCheap(products[0]));

console.log("Check if item 3 is not priced above 500: ");
console.log(isCheap(products[2]));

// Stage 2: store the function in a variable
const check = isCheap;

console.log("is Cheap(stored in check): ");
console.log(check(products[1]));

console.log("Type of check: ");
console.log(typeof check);

console.log("Type of check(products[1]): ");
console.log(typeof check(products[1]));

// Stage 3: pass a function into another function
// Write applyToAll(list, callback). It returns a new array. Each item is the result of callback(item).
const applyToAll = (list, callback) => list.map(item => callback(item));

console.log("Product Names: ");
console.log(applyToAll(products, product => product.name));

console.log("Cheap products: ");
console.log(applyToAll(products, isCheap));

console.log("Empty array(isCheap): ");
console.log(applyToAll([], isCheap));

// Stage 4: return a function
// Write createPriceFilter(max). It returns a function that checks product.price <= max.
const createPriceFilter = (max) => (item) => item.price <= max;

// Write createCategoryFilter(category). It returns a function that checks the category.
const createCategoryFilter = (category) => (item) => item.category === category;

const price500 = products
    .filter(createPriceFilter(500))
    .map(product => product.name);

console.log("Products whose maximum price is 500: ");
console.log(price500);

const kitchenCategory = products
    .filter(createCategoryFilter("kitchen"))
    .map(product => product.name);

console.log("Products in the kitchen category: ");
console.log(kitchenCategory);

const cheapStationery = products
    .filter(createCategoryFilter("stationery"))
    .filter(createPriceFilter(200))
    .map(product => product.name);

console.log("Stationery whose maximum price is 200");
console.log(cheapStationery);

console.log("Products with a price of 0");
console.log(products.filter(createPriceFilter(0)));


// Stage 5: a function that returns a function that builds new objects
const createDiscounter = (rate) => (item) => ({name: item.name, price: item.price - (item.price * rate)});

console.log("Ten percent discounted price: ");
console.log(products.map(createDiscounter(0.1)));

console.log("Check the first Price: ");
console.log(products[0].price);

// Stage 6: a function with two callbacks
const sumWhere = (list, testFn, getValue) => list.filter(testFn).reduce((total, item) => total + getValue(item), 0);

console.log("Total number of stationery in stock: ");
console.log(sumWhere(products, createCategoryFilter("stationery"), product => product.stock));

console.log("Total amount for products whose maximum price is 500: ");
console.log(sumWhere(products, createPriceFilter(500), product => product.price * product.stock));

console.log("Total Price of the product whose stock is 0: ");
console.log(sumWhere(products, product => product.stock === 0, product => product.price));

console.log("Total Price of an empty inventory: ");
console.log(sumWhere([], createPriceFilter(500), product => product.price));


console.log("Checks: ");
const stationeryStock = sumWhere(products, createCategoryFilter("stationery"), product => product.stock);
const bagsStock = sumWhere(products, createCategoryFilter("bags"), product => product.stock);
const kitchenStock = sumWhere(products, createCategoryFilter("kitchen"), product => product.stock);

const groupStock = stationeryStock + bagsStock + kitchenStock;
const totalStock = sumWhere(products, () => true, product => product.stock);

console.log(`Check 1: ${groupStock === totalStock}`);

const afterFirstProductPrice = products[0].price;
const lengthAfter = products.length;

console.log(`Check 2: ${originalFirstProductPrice === afterFirstProductPrice && originalLength === lengthAfter}`);

const priceUnder100 = createPriceFilter(100);
const priceUnder500 = createPriceFilter(500);

const check3 =
    priceUnder100(products[0]) === false &&
    priceUnder500(products[0]) === true;

console.log(`Check 3: ${check3}`);

const emptyApply = applyToAll([], isCheap);
const emptySum = sumWhere([], createPriceFilter(500), product => product.price);

console.log(`Check 4: ${emptyApply.length === 0 && emptySum === 0}`);