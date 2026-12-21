const RENT_GOAL = 50000;
const INITIAL_SAVING = 3000;
const MONTHLY_INCREMENT = 500;

let currentMonthSaving = INITIAL_SAVING
let monthlyTotalSaving = 0
let monthNumber = 1

while (monthlyTotalSaving < RENT_GOAL){
    monthlyTotalSaving += currentMonthSaving;
    console.log(`Month${monthNumber}: Saved: ${currentMonthSaving} total ${monthlyTotalSaving}`);
    monthNumber++;
    currentMonthSaving += MONTHLY_INCREMENT;
}
