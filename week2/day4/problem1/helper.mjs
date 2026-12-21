// helpers.mjs holds sumAll, average and describePayment

// Stage 3: Destructuring in parameters
// Write describePayment. Destructure in the parameter list. Do not use a name for the whole payment.

export const describePayment = ( { id, tenant: {name: currentName, unit}, amount, method = "Unknown"} ) => {
    return `#${id} ${currentName} (${unit}) paid ${amount} by ${method}`;
};

// Write sumAll(...numbers). It adds any count of numbers.
export const sumAll = (...numbers) => numbers.reduce((total, number) => total + number, 0);

// Write average(label, ...numbers). It returns text like Rent: 11166.67. With no numbers, it returns Empty: 0.00 (for label "Empty").
export const average = (label, ...numbers) => {
    if (label === "Empty"){
        return "Empty: 0.00"
    }

    const total = numbers.reduce((total, number) => total + number, 0);
    const average = total / numbers.length;
    return (`${label}: ${average.toFixed(2)}`);
};
