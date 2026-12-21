"use strict";

const vehicles = [
    { id: 1, plate: "KDA 101A", route: "Thika", driver: "Wanjiru", trips: 8, collected: 24000, needsService: false },
    { id: 2, plate: "KDB 202B", route: "Kikuyu", driver: "Otieno", trips: 6, collected: 15000, needsService: true },
    { id: 3, plate: "KDC 303C", route: "Thika", driver: "Kamau", trips: 9, collected: 30600, needsService: false },
    { id: 4, plate: "KDD 404D", route: "Ngong", driver: "Achieng", trips: 0, collected: 0, needsService: true },
    { id: 5, plate: "KDE 505E", route: "Kikuyu", driver: "Mwangi", trips: 7, collected: 19600, needsService: false },
    { id: 6, plate: "KDF 606F", route: "Ngong", driver: "Njeri", trips: 5, collected: 11000, needsService: false },
];

const originalLength = vehicles.length;
const originalCollected = vehicles[0].collected;
const originalPlate = vehicles[0].plate;

// Part 1: map
// plates: an array with all the plates
const plates = vehicles.map(vehicle => vehicle.plate);

console.log("Plates: ");
console.log(plates);

// summaries: an array of new objects. Each has plate and avgPerTrip. The average is collected / trips. 
// For a vehicle with 0 trips, the average is 0
const summaries = vehicles.map(vehicle =>{
    let avgPerTrip ;
    if (vehicle.trips === 0){
        avgPerTrip = 0;
    } else {
        avgPerTrip = vehicle.collected / vehicle.trips;
    }

    return {
        plate: vehicle.plate, 
        avgPerTrip: avgPerTrip,
    };
});

console.log("Average collected per trip: ");
console.log(summaries);

// Part 2: filter
// activeVehicles: the vehicles with more than 0 trips.
const activeVehicles = vehicles.filter(vehicle => vehicle.trips > 0);

console.log("Active Vehicles: ");
console.log(activeVehicles);

// serviceList: the vehicles that need service.
const serviceList = vehicles.filter(vehicle => vehicle.needsService === true);

console.log("Vehicles that need service: ");
console.log(serviceList);

// One chain: the Kikuyu vehicles with 7 trips or more.
const mostTripsKikuyu = vehicles
    .filter(vehicle => vehicle.route === "Kikuyu")
    .filter(vehicle => vehicle.trips >= 7);

console.log("Vehicles with the most trips in Kikuyu: ");
console.log(mostTripsKikuyu);

const expectedLength = 5;
console.log(`Check status of active vehicles: ${expectedLength === activeVehicles.length}`);

// Part 3: reduce
// totalCollected.
const totalCollected = vehicles.reduce((total, vehicle) => total + vehicle.collected, 0);

console.log("The total collected fare is: ");
console.log(totalCollected);

// totalTrips
const totalTrips = vehicles.reduce((total, vehicle) => total + vehicle.trips, 0);
console.log("The total trips are: ");
console.log(totalTrips);

// collectedByRoute: an object that holds the total collected for each route. The accumulator starts as {}.
//  Use the route name as the key. Use (result[key] || 0) as in the lesson.
const collectedByRoute = vehicles.reduce((result, vehicle) => {
    result[vehicle.route] = (result[vehicle.route] || 0) + vehicle.collected;
    return result;
}, {});

console.log("Amount collected by Route: ");
console.log(collectedByRoute);

// topVehicle: the whole vehicle object with the largest collected. reduce must return the object.
const topVehicle = vehicles.reduce((best, vehicle) => {
    if (vehicle.collected > best.collected){
        return vehicle;
    }
    return best;
});

console.log("The vehicle with the highest amount collected: ");
console.log(topVehicle);

// Part 4: find and findIndex
// find: the vehicle with the plate KDC 303C. Expected id: 3.
const vehicleKDC303C = vehicles.find(vehicle => vehicle.plate === "KDC 303C" );
console.log("Vehicle with the plate KDC 303C: ");
console.log(vehicleKDC303C);

// find with the plate KZZ 999Z. The result is undefined. Use an if and else to print Vehicle not found.
const plateKZZ999Z = vehicles.find(vehicle => vehicle.plate === "KZZ 999Z"); 

console.log("Vehicle with the plate KZZ 999Z");
if (plateKZZ999Z) {
    console.log(plateKZZ999Z) ;
} else {
    console.log("Vehicle not found");
}

// findIndex: the position of the driver Achieng. Expected: 3.
const achiengIndex = vehicles.findIndex(vehicle => vehicle.driver === "Achieng");

console.log("Achieng index: ");
console.log(achiengIndex);

// findIndex for the driver Nobody. Expected: -1 
const nobodyIndex = vehicles.findIndex(vehicle => vehicle.driver === "Nobody");

console.log("Index of Nobody: ");
console.log(nobodyIndex);


// Part 5: some and every
// Does any vehicle need service?
const vehicleNeedService = vehicles.some(vehicle => vehicle.needsService === true);

console.log("Does any vehicle need service? ");
console.log(vehicleNeedService);

// Does every vehicle have trips above 0?
const allHaveTrips = vehicles.every(vehicle => vehicle.trips > 0);

console.log("Does every vehicle have trips above 0?: ");
console.log(allHaveTrips);

// Is every collected value 0 or more?
const allCollectedNonNegative = vehicles.every(vehicle => vehicle.collected >= 0);

console.log("Is every collected value 0 or more?: ");
console.log(allCollectedNonNegative);

// Did any vehicle collect more than 40000?
const hasHugeCollected = vehicles.some(vehicle => vehicle.collected > 40000);

console.log("Did any vehicle collect more than 40000?: ");
console.log(hasHugeCollected);

// Part 6: one chain with three methods
const levy = vehicles
    .filter(vehicle => !vehicle.needsService && vehicle.trips > 0)
    .map(vehicle => vehicle.collected / 10)
    .reduce((total, amount) => total + amount, 0);

console.log("Total Levy: ");
console.log(levy);

// Part 7: checks
// Check 1: the three route totals added together equal totalCollected. 
// Read the three values from collectedByRoute.

const totalRouteCollected = collectedByRoute.Thika + collectedByRoute.Kikuyu + collectedByRoute.Ngong;
console.log(`Check 1: ${totalRouteCollected === totalCollected}`);

// Check 2: the number of vehicles with trips above 0, plus the number with 0 trips, equals vehicles.length.
const lengthTrips0 = vehicles.filter(vehicle => vehicle.trips === 0).length;
const lengthTripsAbove0 = vehicles.filter(vehicle => vehicle.trips > 0).length;
const totalLength = lengthTrips0 + lengthTripsAbove0;
console.log(`Check 2: ${totalLength === originalLength}`);

// Check3: data consistency 

summaries[0].plate = "CHANGED";

const check3 =
    vehicles.length === originalLength &&
    vehicles[0].collected === originalCollected &&
    vehicles[0].plate === originalPlate;

console.log(`Check 3: ${check3}`);

// check 4: 
const everyHasTrips = vehicles.every(vehicle => vehicle.trips > 0);
const noneHasZeroTrips = !vehicles.some(vehicle => vehicle.trips === 0);

console.log(`Check 4: ${everyHasTrips === noneHasZeroTrips}`);