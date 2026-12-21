const bankAccount = (name) => {
    let balance = 1000;

    return {
        deposit : (amount) => balance += amount,

        withdraw : (amount) => {
            if (amount > balance) {
                return "Insufficient funds";
            } else {
                balance -= amount;
            }
        },

        checkBalance : (name) => balance,
    }


}

const philip =  bankAccount("Philip");
console.log(philip.withdraw(2000));

const daniel = bankAccount("Daniel");
console.log(daniel.deposit(1200));

console.log(philip.checkBalance());
console.log(daniel.checkBalance());



