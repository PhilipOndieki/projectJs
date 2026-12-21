import items from "./shop.mjs";
import { sumAll, average, cheapest } from "./tools.mjs";

const stocks = items.map(item => item.stock);
const prices = items.map(item => item.price);

console.log(sumAll(...stocks));
console.log(average("Price", ...prices));
console.log(cheapest(...prices));