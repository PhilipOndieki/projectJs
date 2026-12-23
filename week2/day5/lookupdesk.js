"use strict";

const tenants = [
    { id: 1, name: "Wanjiru", unitId: "A1" },
    { id: 2, name: "Otieno", unitId: "B2" },
    { id: 3, name: "Kamau", unitId: "Z9" },
];

const units = [
    { id: "A1", rent: 15000, paid: 15000 },
    { id: "B2", rent: 12000, paid: 7000 },
];

// Promise version
const getTenant = (id) => new Promise((resolve, reject) => {
    setTimeout(() => {
        const tenant = tenants.find(t => t.id === id);
        tenant ? resolve(tenant) : reject(new Error(`Tenant ${id} not found`));
    }, 50);
});

const getUnit = (unitId) => new Promise((resolve, reject) => {
    setTimeout(() => {
        const unit = units.find(u => u.id === unitId);
        unit ? resolve(unit) : reject(new Error(`Unit ${unitId} not found`));
    }, 50);
});

// Callback version. The callback gets (error, result).
const getTenantCb = (id, callback) => {
    setTimeout(() => {
        const tenant = tenants.find(t => t.id === id);
        tenant ? callback(null, tenant) : callback(new Error(`Tenant ${id} not found`));
    }, 50);
};

const getUnitCb = (unitId, callback) => {
    setTimeout(() => {
        const unit = units.find(u => u.id === unitId);
        unit ? callback(null, unit) : callback(new Error(`Unit ${unitId} not found`));
    }, 50);
};

// A fake fetch. It never rejects. A bad address gives ok: false.
const fakeFetch = (url) => new Promise((resolve) => {
    setTimeout(() => {
        if (url === "/api/tenants") {
            resolve({ ok: true, status: 200, json: () => Promise.resolve(tenants) });
        } else {
            resolve({ ok: false, status: 404, json: () => Promise.resolve({}) });
        }
    }, 50);
});

// Stage 2: Callbacks (card 1)
// Callback that runs later	setTimeout(() => { ... }, 50);

const showBalanceCb = (id) => {
  getTenantCb(id, (error, result) => {
    if (error) {
        console.log(error.message);
        return;
    }

    getUnitCb(result.unitId, (error2, result2) => {
        if (error2){
            console.log(error2.message);
            return;
        }

        console.log(`${result.name} owes ${result2.rent - result2.paid}`);
    })
  })

};

showBalanceCb(1);
showBalanceCb(2);
showBalanceCb(3);
showBalanceCb(9);
    
const checkAmount = (amount) =>
    new Promise((resolve, reject) => {
        amount > 0
            ? resolve(`Amount accepted: ${amount}`)
            : reject(new Error("Invalid amount"));
    })
        .then((message) => console.log(message))
        .catch((error) => console.log(error.message))
        .finally(() => console.log("Done"));

checkAmount(5000);
checkAmount(-1);

// Stage 4: Chain (card 4)
const chain = (start) => Promise.resolve(start)
    .then(n => n + n/10)
    .then(result => result - 200)
    .then(final => {
        const error = new Error("Over limit")
        final > 12000 ? console.log(`Error: ${error.message}`) : console.log (`Total: KES ${final}`);
    })

chain(10000);
chain(15000);

// Stage 5: async and await (cards 5, 6 and 7)
// const f = async () => { ... };
// const value = await somePromise;
// try { await ... } catch (error) { ... }

const getBalance = async (id) => {
    const tenant = await getTenant(id);
    const unit = await getUnit(tenant.unitId);
    
    console.log(unit.rent - unit.paid);
}

await getBalance(1);
await getBalance(2);

const showBalance = async (id) => {
    try {
        const tenant = await getTenant(id);
        const balance = tenant.rent - tenant.paid;
        console.log(`Tenant ${tenant.id} owes ${balance}`)
    } catch(error) {
        console.log(`Error: ${error.message}`);
    } finally {
        console.log("Lookup finished");
    }
}



showBalance(1);
showBalance(2);
showBalance(3);
showBalance(9);


// Stage 6: Check the response (card 8)
// if (!response.ok) { throw new Error(...); }

const loadTenantNames = async (url) => {
    const response = await fakeFetch(url);
    if (response.ok){
        new Error("Request failed with status 404")
    }

    try {
        const tenants = await response.json();
        const tenantsGroup = tenants.map(tenant => tenant.name);
        console.log(tenantsGroup);
    } catch (error){
        console.log(error.message)
    }
}

await loadTenantNames("/api/tenants");
await loadTenantNames("/api/nope");


// Stage 7: Real fetch (optional)
const getUserNames = async () => {
    try {
        const response = await fetch (
            `https://jsonplaceholder.typicode.com/users`
        )
        
        if (!response.ok) {
            throw new Error("Failed to retrieve user")
        }

        const users = await response.json();
        const GroupUsers = users.map(user => user.name);
        console.log(GroupUsers);
    } catch (error){
        console.log(error.message);
    }
}

getUserNames();

const getEmail = async (id) => {
    try {
        const response = await fetch (
            `https://jsonplaceholder.typicode.com/users/${id}`
        );

        if (!response.ok){
            throw new Error("Failed to retrieve user")
        }

        const user = await response.json();

        console.log(user.email);
        
    } catch (error){
        console.log("Error: ", error.message);
    }
}

getEmail(1);
getEmail(9999);