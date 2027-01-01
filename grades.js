const grades = [7, 9, 5, 10, 6];
let total = 0;
let highest = grades[0];
let lowest = grades[0];

for (const grade of grades) {
    total += grade;

    if (grade > highest) {
        highest = grade;
    }

    if (grade < lowest) {
        lowest = grade;
    }
}
const average = total / grades.length;

console.log(`Average: ${average}`);
console.log(`Highest: ${highest}`);
console.log(`Lowest: ${lowest}`);