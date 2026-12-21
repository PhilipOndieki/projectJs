
const MONTHLY_RENT = 20000;
const LATE_FEE_RATE = 0.05;
const LEASE_MONTHS = 12;
const REMINDER_LIMIT = 20000;
const FINAL_NOTICE_LIMIT = 40000;
const STATEMENT_INTERVAL = 6;

const FULL_PAYMENT = 20000;
const PARTIAL_PAYMENT = 12000;
const NO_PAYMENT = 0;
const CATCH_UP_PAYMENT = 25000;

let totalPaid = 0;
let totalFees = 0;
let highestBalance = 0;
let accountClear = 0;
let balance = 0;

for(let month = 1; month <= LEASE_MONTHS; month++){
    // Step 1: late fee on the balance carried from last month
    let lateFee = 0;
    
    if (balance > 0){
        lateFee = balance * LATE_FEE_RATE
    }
    balance += lateFee;

    // Step 2: charge the rent
    balance += MONTHLY_RENT;

    // Step 3: find the payment for this month
    let payment = 0;
    if (month <= 4){
        payment = FULL_PAYMENT
    } else if(month <= 7){
        payment = PARTIAL_PAYMENT
    } else if(month === 8){
        payment = NO_PAYMENT
    } else{
        payment = CATCH_UP_PAYMENT
    }

    totalPaid += payment
    totalFees += lateFee

    // Step 4: apply the payment
    balance -= payment

    let notice;

    if (balance <= 0){
        notice = "Account clear"
        accountClear++;
    } else if (balance <= REMINDER_LIMIT){
        notice = "Reminder"
    } else if (balance <= FINAL_NOTICE_LIMIT){
        notice = "Final notice"
    } else{
        notice = "Legal action warning"
    }

    console.log(`Month ${month} | Fee: ${lateFee.toFixed(2)} | Paid: ${payment} | Balance: ${balance.toFixed(2)} | ${notice}`);

    if (balance > highestBalance ){
        highestBalance = balance;
        monthNumber = month;
    }
    if (month % STATEMENT_INTERVAL === 0){
        console.log(`Half-year statement: total paid ${totalPaid}`)
    }

}

console.log(`Month ${monthNumber} balance is ${highestBalance}. This is the highest balance`)
console.log(`The number of months with Account Clear is ${accountClear}`)