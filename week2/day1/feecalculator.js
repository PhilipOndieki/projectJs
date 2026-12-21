"use strict";
// Write createFeeCalculator(rate). It returns a function. The returned function takes an amount and returns amount * rate.

const createFeeCalculator = (rate) => (amount) => amount * rate;

const vat = createFeeCalculator(0.16);
console.log(vat(1000));

const commission = createFeeCalculator(0.05);
console.log(commission(1000));
console.log(commission(2500));

console.log([1000, 2500].map(vat));
