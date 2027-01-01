const sessionMinutes = [45, 20, 45, 45];
const sessionLabels = sessionMinutes.map((minutes, index) => {
    return `Session ${index + 1}: ${minutes} minutes`;
});
console.log(sessionLabels);