const agreements = [
    { name: "Phone plan", amount: 50, paid: true },
    { name: "Credit card", amount: 210, paid: false },
    { name: "Internet", amount: 50, paid: false},
];

const nextAgreement = agreements.find((agreement) => {
    return agreement.paid === false;
});

console.log(nextAgreement);