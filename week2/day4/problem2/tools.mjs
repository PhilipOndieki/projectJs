// tools.mjs holds sumAll, average and cheapest. It uses named exports. 
// It must not print anything and must not import items.

// sumAll(...numbers) adds any count of numbers.
export const sumAll = (...numbers) => numbers.reduce((total, number) => total + number, 0);

// average(label, ...numbers) returns text like Price: 159.00. With no numbers, 
// it returns Sales:0.00 for the label "Sales". This must work for any label.
export const average = (label, ...numbers) => {
    if ( sumAll(...numbers) === 0){
        return `${label}: 0.00`;
    }

    const average = sumAll(...numbers)/ numbers.length;
    return `${label}: ${average}`;
};

// cheapest(...prices) returns the lowest price. With no arguments, it returns null.
export const cheapest = (...prices) => {
    if (Math.min(...prices) === Infinity){
        return null
    }

    return Math.min(...prices)
};
