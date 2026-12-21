"use strict";
const units = [
    { unitNumber: "A1", floor: 1, rent: 18000, paid: 18000, tenant: {name: "Wanjiku", phone: "0700 000 001"} },
    { unitNumber: "A2", floor: 1, rent: 22000, paid: 15000, tenant: {name: "Otieno", phone: "0700 000 002"} },
    { unitNumber: "B1", floor: 2, rent: 25000, paid: 25000, tenant: {name: "Kamau", phone: "0700 000 003"} },
    { unitNumber: "B2", floor: 2, rent: 24000, paid: 0, tenant: null },
    { unitNumber: "B3", floor: 2, rent: 20000, paid: 5000, tenant: {name: "Achieng", phone: "0700 000 004"} },
];

// Number of units
console.log(`The number of units is ${units.length}`);

// The tenant name of the first unit
console.log(`The tenant name of the first unit is ${units[0].tenant.name}`);

// The unit number of the last unit. Do not hardcode the index. Use .length
console.log(`The unit number of the last unit is ${units[units.length - 1].unitNumber}`);

// Stage 2: change the data
// Add a new unit with push: C1, floor 3, rent 26000, paid 0, tenant Mwangi, phone 0700 000 005.
units.push({ unitNumber: "C1", floor: 3, rent: 26000, paid: 0, tenant: {name: "Mwangi", phone: "0700 000 005"}});

// Otieno pays 2000 more. Update his unit with +=.
units[1].paid += 2000;

// Print the new array length and the new paid value of A2.
console.log(`The new array length is ${units.length}`);
console.log(`The new paid value of A2 is ${units[1].paid}`);

// Tests:
console.log(units.length);
console.log(units[1].paid);
console.log(units[5].unitNumber);
console.log(units[3].tenant);

// Stage 3: write four functions

// getBalance(unit) returns rent minus paid.
function getBalance(unit){
    return unit.rent - unit.paid;
}

// isOccupied(unit) returns true or false.
function isOccupied(unit){
    return unit.tenant !== null;
}

// getTenantName(unit) returns the tenant name, or the text Vacant.
function getTenantName(unit){
    // If tenant name is there return the value else return Vacant 
    // return unit.tenant?.name ?? "Vacant";
    if (isOccupied(unit)){
        return unit.tenant.name;
    } else {
        return "Vacant";
    }
}

// formatUnitLine(unit) returns one text line. Use the three functions above inside it.
console.log("Format unit line: ");
function formatUnitLine(unit){
    let unitNumber = unit.unitNumber;
    let floor = unit.floor;
    let tenantName = getTenantName(unit);
    let rent = unit.rent;
    let paid = unit.paid;
    let balance;

    if (isOccupied(unit)){
        balance = getBalance(unit);
    } else {
        balance = "-";
    } 

    return `${unitNumber} | Floor ${floor} | ${tenantName} | Rent: ${rent} | Paid: ${paid} | Balance: ${balance}`;
}

console.log(getBalance(units[1]));
console.log(getBalance(units[0]));
console.log(getTenantName(units[4]));
console.log(isOccupied(units[3]));
console.log(isOccupied(units[0]));
console.log(getTenantName(units[0]));
console.log(getTenantName(units[3]));
console.log(formatUnitLine(units[1]));
console.log(formatUnitLine(units[3]));



// Stage 4: print the register
// Use a for loop over units. Print one line per unit in this format:
// calculate the balance
console.log("Stage4: Summary: ");
for (let i = 0; i < units.length; i++){

    console.log(formatUnitLine(units[i]));
}

// Stage 5: print the summary
console.log("Stage 5 summary: ")
let occupiedUnits = 0;
let vacantUnits = 0;
let expectedRent = 0;
let totalPaid = 0;
let totalArrears = 0;
let highestArrears = 0;
let highestArrearsUnit;
let highestArrearsTenant;
let arrearsList = [];


for (let i = 0; i < units.length; i++){
    // check if vacant
    if (isOccupied(units[i])){
        occupiedUnits++;

        let rent = units[i].rent;
        let paid = units[i].paid;

        expectedRent += rent;
        totalPaid += paid;

        let arrears = getBalance(units[i]);
        totalArrears += arrears;

        if (arrears > 0){
            arrearsList.push(units[i].unitNumber);
        }

        if (arrears > highestArrears){
            highestArrears = arrears;
            highestArrearsUnit = units[i].unitNumber;
            highestArrearsTenant = getTenantName(units[i]);
        }
    } else {
        vacantUnits++;
    }

}

let expectedArrears = expectedRent - totalPaid;
let collectionRate = (totalPaid / expectedRent) * 100;
let arrearsListLength = arrearsList.length;

console.log(`The number of occupied units is ${occupiedUnits}`);
console.log(`The number of vacant units is ${vacantUnits}`);
console.log(`Count check: ${occupiedUnits + vacantUnits === units.length}`);
console.log(`The expected rent is ${expectedRent}`);
console.log(`The total paid rent is ${totalPaid}`);
console.log(`Arrears check: ${totalArrears === expectedArrears}`);
console.log(`The total arrears is ${totalArrears}`);
console.log(`The collection rate is ${collectionRate.toFixed(2)}%`);
console.log(`The unit with the highest arrears: unit number ${highestArrearsUnit}, tenant name ${highestArrearsTenant} and amount ${highestArrears}`);
console.log("Units with arrears: ");
console.log(arrearsList)
console.log(`The length of the arrears array is ${arrearsListLength}`);








