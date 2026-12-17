const statuses = [
    "new",
    "processing",
    "paid",
    "shipped",
    "delivered"
];
console.log(statuses.includes("paid"));
console.log(statuses.includes("cancelled"));
console.log(statuses.indexOf("shipped"));
console.log(statuses.indexOf("cancelled"));
statuses.push("cancelled");
console.log(statuses.includes("cancelled"));
console.log(statuses.indexOf("cancelled"));