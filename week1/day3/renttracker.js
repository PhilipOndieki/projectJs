const MONTHLY_RENT_CHARGED = 20000;

let monthNumber = 1;
let currentRentPaid = 0;
let rentPaid = 20000;
let firstRent = 12000;
let secondRent = 0;
let thirdRent = 25000;
let finalMonthBalance = 0;
let previousMonthBalance = 0;
let lateMonthFee = 0;
let noticeRules;
let totalRentPaid = 0;
let highestBalance = 0;
let accountClear = 0;

for (let i = 1; i <= 12; i++){
    if (monthNumber <= 4){
        currentRentPaid = rentPaid;
    } else if (monthNumber <= 7){
        currentRentPaid = firstRent;
    } else if (monthNumber === 8){
        currentRentPaid = secondRent;
    } else {
        currentRentPaid = thirdRent;
    };
    totalRentPaid += currentRentPaid;
    
    finalMonthBalance = MONTHLY_RENT_CHARGED + lateMonthFee - currentRentPaid;
    finalMonthBalance += previousMonthBalance

    
    if (finalMonthBalance <= 0 ){
        noticeRules = "Account clear";
        accountClear++;
    } else if (finalMonthBalance <= 20000){
        noticeRules = "Reminder";
    } else if (finalMonthBalance <= 40000){
        noticeRules = "Final notice";
    } else {
        noticeRules = "Legal action warning";
    }
        

    console.log(`Month ${monthNumber} | Fee: ${lateMonthFee.toFixed(2)} | Paid: ${currentRentPaid} | Balance: ${finalMonthBalance.toFixed(2)} | ${noticeRules}`);
    if (monthNumber % 6 === 0){
        console.log(`Half-year statement: total paid ${totalRentPaid}`);
    };

    if (finalMonthBalance > highestBalance){
        highestBalance = finalMonthBalance;
        console.log(highestBalance);
    };

    if (monthNumber === 12){
        console.log(`The months with Account clear are ${accountClear}`);
    }
    

    lateMonthFee = finalMonthBalance * 0.05;
    previousMonthBalance = finalMonthBalance;
    monthNumber++;
}     