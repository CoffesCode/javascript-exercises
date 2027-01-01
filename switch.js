const dayType = "on-call";

switch (dayType) {
    case "normal":
        console.log("Normal work day: 8:00 AM to 5:24 PM.");
        break;
    case "on-call":
        console.log("On-call day: stay ready until 10:00 PM.");
        break;
    case "day-off":
        console.log("Day off: rest and recharge.");
        break;
    default:
        console.log("Unknow day type.");
}
