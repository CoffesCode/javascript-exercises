const sessionMinutes = [45, 20, 45, 45];

const totalMInutes = sessionMinutes.reduce((total, minutes) => {
    return total + minutes;
}, 0);

console.log(`Total study time: ${totalMInutes} minutes`);