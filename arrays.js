const studyTopics = ["HTML", "CSS", "JavaScript", "React"];

console.log(`Total topics: ${studyTopics.length}`);
console.log(`First topic: ${studyTopics[0]}`);

studyTopics.push("Node.js");

for (const topic of studyTopics) {
    console.log(`- ${topic}`);
}