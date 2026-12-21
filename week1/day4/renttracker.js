const LATE_FEE_RATE = 0.05;
const MONTHLY_RENT = 20000;
const REMINDER_LIMIT = 20000;
const FINAL_NOTICE_LIMIT = 40000;
const LEASE_MONTHS = 12;

const FULL_PAYMENT = 20000;
const PARTIAL_PAYMENT = 12000;
const NO_PAYMENT = 0;
const CATCH_UP_PAYMENT = 25000;

let balance = 0;

function calculateLateFee(currentBalance, rate){
    if (currentBalance > 0 ){
        return currentBalance * rate;
    } else {
        return 0;
    }
}

function getPayment(month){  
    // A month outside the lease has no payment history. Return 0.
    if (month < 1 || month > LEASE_MONTHS){
        return 0;
    }
    
    if (month <= 4){
        return FULL_PAYMENT;
    } else if (month <= 7){
        return PARTIAL_PAYMENT;
    } else if (month === 8){
        return NO_PAYMENT;
    } else {
        return CATCH_UP_PAYMENT;
    }
}

function getNotice(balance){

    if (balance <= 0){
       return "Account clear";
        
    } else if (balance <= REMINDER_LIMIT){
        return "Reminder";

    } else if (balance <= FINAL_NOTICE_LIMIT){
       return "Final notice";

    } else {
        return "Legal action warning";
    }
}
  
const formatLine = function(month, fee, payment, balance, notice){
    return `Month ${month} | Fee: ${fee.toFixed(2)} | Paid: ${payment} | Balance: ${balance.toFixed(2)} | ${notice}`;
};

for (let month = 1; month <= LEASE_MONTHS; month++){
    // Calculate the late fees 
    const fee = calculateLateFee(balance, LATE_FEE_RATE);

    balance += fee;

    // Charge the rent
    balance += MONTHLY_RENT;

    // Apply the payment
    const payment = getPayment(month);

    balance -= payment;

    // Show notice 
    const notice = getNotice(balance);

    // Print on the console
    console.log(formatLine(month, fee, payment, balance, notice));
}
