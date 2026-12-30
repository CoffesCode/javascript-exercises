const name = "Ricardo";
const sessionsPerWeek = 4;
const minutesPerSession = 45;
let completedSessions = 2;
const isLearning = true;

const weeklyMinutes = sessionsPerWeek * minutesPerSession;
const remainingSessions = sessionsPerWeek - completedSessions;

console.log(`Hello, my name is ${name}.`);
console.log(`I study ${weeklyMinutes} minutes per week.`);
console.log(`Sessions completed: ${completedSessions}`);
console.log(`Sessions remaining: ${remainingSessions}`);
console.log(`Am I learning? ${isLearning}`);


