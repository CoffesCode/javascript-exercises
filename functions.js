function calculateWeeklyMinutes(sessions, minutesPerSession) {
    return sessions * minutesPerSession;
}

const normalWeek = calculateWeeklyMinutes(4, 45);
const lightWeek = calculateWeeklyMinutes(5, 20);

console.log(`Normal week: ${normalWeek} minutes`);
console.log(`Light week: ${lightWeek} minutes`);