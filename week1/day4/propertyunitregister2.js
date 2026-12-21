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


// occupiedUnits: the occupied units only.

const occupiedUnits = units.filter(unit => isOccupied(unit));
console.log("Occupied Units: ");
console.log(occupiedUnits);
console.log(`The number of occupied units is ${occupiedUnits.length}`);

// unitsWithArrears: the occupied units with a balance above 0.
const unitsWithArrears = occupiedUnits.filter(unit => getBalance(unit) > 0 );
console.log("Units with Arrears: ");
console.log(unitsWithArrears);
console.log(`The number of units with arrears is ${unitsWithArrears.length}`);

// Part 2: map()
// unitNumbers: an array of all unit numbers.
console.log("Unit Numbers: ");
const unitNumbers = units.map(unit => unit.unitNumber);
console.log(unitNumbers);

// tenantNames: an array of all tenant names. A vacant unit shows Vacant
console.log("Tenant Names: ");
const tenantNames = units.map(unit => getTenantName(unit));
console.log(tenantNames);

// balances: an array with the balance of each occupied unit. Chain filter and map.
console.log("Balances: ");
const balances = occupiedUnits.map(unit => getBalance(unit));
console.log(balances);

// Part 3: reduce()
// expectedRent: the total rent of the occupied units.
const expectedRent = occupiedUnits.reduce((total, unit) => total + unit.rent, 0);
console.log("Expected Rent: ");
console.log(expectedRent);

// totalPaid: the total paid by the occupied units.
const totalPaid = occupiedUnits.reduce((total, unit) => total + unit.paid, 0);
console.log("Total Rent Paid: ")
console.log(totalPaid);

// totalArrears: the total of the balances of the occupied units.
const totalArrears = balances.reduce((total, balance) => total += balance, 0);
console.log("Total Arrears: ")
console.log(totalArrears);

// highestArrearsUnit: the unit object with the highest balance. reduce must return the whole unit, not a number.
console.log("Highest arrears Unit: ")
const highestArrearsUnit = occupiedUnits.reduce((best, unit) => {
    if (getBalance(unit) > getBalance(best)){
        return unit;
    }
    return best;
});
console.log(highestArrearsUnit);

// Part 4: find()
// The unit with the number B2.
const unitB2 = units.find(unit => unit.unitNumber === "B2");
console.log("Unit B2: ")
console.log(unitB2);

// The first unit with arrears above 10000.
console.log("The first unit with arrears above 1000: ")
const firstUnitAbove10000 = occupiedUnits.find(unit => getBalance(unit) > 10000);
console.log(firstUnitAbove10000);

// The unit with the number Z9. Print the result.
console.log("Unit with unit number Z9");
const unitZ9 = units.find(unit => unit.unitNumber === "Z9");
console.log(unitZ9);



// Part 5: one chain
// Write one chained expression. It returns an array of the unit numbers of the occupied units that have arrears. Use filter and map only.
console.log("Units with arrears: ")
const unitNumbersArray = occupiedUnits
    .filter(unit => getBalance(unit) > 0)
    .map(unit => unit.unitNumber);
console.log(unitNumbersArray);
const totalBalance = expectedRent - totalPaid;
console.log(`Check 1: Balance ${totalBalance === totalArrears }`);
console.log(`Check 2: ${unitsWithArrears.length === unitNumbersArray.length}`);
console.log(`Check 3: ${units.length}`);