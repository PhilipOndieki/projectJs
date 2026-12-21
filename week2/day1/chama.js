"use strict";

// Write createChama(groupName, groupTarget). It returns an object with five functions. The data stays private inside the closure.
const createChama = (groupName, groupTarget) => {
    let totalSaved = 0;
    const contributions = [];
    

    return {

        contribute : (member, amount) => {
            if (amount <= 0 ){
                return "Invalid amount";
            } 

            // the key and value share the same name so this is the shortform of creating the object
            contributions.push({member, amount});

            totalSaved += amount;
            return `${member} contributed ${amount}. Total: ${totalSaved}`;
            
        },
        // getTotal() - Returns the total saved.
        getTotal: () => totalSaved,

        // getMemberTotal(member) - Returns the total of one member. Return 0 for an unknown member.
        getMemberTotal: (member) => {
            return contributions
                .filter(contribution => contribution.member === member)
                .reduce((total, contribution) => total + contribution.amount, 0);
        }, 

        // getProgress() - Returns the total as a percentage of the target, as a text with 2 decimals.
        getProgress: () => (totalSaved / groupTarget * 100).toFixed(2),

        // hasReachedTarget()	Returns true if the total is at least the target.
        hasReachedTarget: () => totalSaved >= groupTarget, 
    };
    
};

const umoja = createChama("Umoja Chama", 10000);
const tumaini = createChama("Tumaini Chama", 5000);
console.log(umoja.contribute("Wanjiku", 2000));
console.log(umoja.contribute("Otieno", 3000));
console.log(umoja.contribute("Wanjiku", 1500));
console.log(umoja.contribute("Kamau", -500));
console.log(umoja.contribute("Kamau", 0));
console.log(tumaini.contribute("Achieng", 5000));

console.log(umoja.getTotal());
console.log(tumaini.getTotal());

console.log(umoja.getMemberTotal("Wanjiku"));
console.log(umoja.getMemberTotal("Nobody"));

console.log(umoja.getProgress());

console.log(umoja.hasReachedTarget());
console.log(tumaini.hasReachedTarget());

const totalCheck = umoja.totalSaved;

const totalBeforeInvalid = umoja.getTotal();
console.log(totalBeforeInvalid);
umoja.contribute("Kamau", -500);
umoja.contribute("Kamau", 0);
const totalAfterInvalid = umoja.getTotal();
console.log(totalAfterInvalid);

console.log(totalCheck)
const sum = umoja.getMemberTotal("Wanjiku") + umoja.getMemberTotal("Otieno") + umoja.getMemberTotal("Kamau");
console.log(`Check 1: ${umoja.getTotal() === sum}`);

umoja.getTotalBefore = umoja.getTotal();
tumaini.contribute("Njeri", 1000);
console.log(`Check 2: ${umoja.getTotal() === umoja.getTotalBefore}`);

console.log(`Check 3: ${totalAfterInvalid === totalBeforeInvalid}`);

console.log(`Check 4: ${umoja.getMemberTotal("Achieng") === 0 && tumaini.getMemberTotal("Wanjiku") === 0}`);

