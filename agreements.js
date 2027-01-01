const agreements = [
    { name: "Phone plan", amount: 50, paid: true },
    { name: "Credit card", amount: 210, paid: false },
    { name: "Internet", amount: 50, paid: false },
    { name: "Gym", amount: 100, paid: true },
];

const unpaidAgreements = agreements.filter((agreement) => {
    return agreement.paid === false;
});

const unpaidLabels = unpaidAgreements.map((agreement) => {
    return `${agreement.name}: $${agreement.amount}`;
});

const totalUnpaid = unpaidAgreements.reduce((total, agreement) => {
    return total = agreement.amount;
}, 0);

console.log(unpaidLabels);
console.log(`Total unpaid: $${totalUnpaid}`);