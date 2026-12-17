const queue = ["Иван", "Анна", "Мария"];
queue.push("Пётр");
console.log(queue);
queue.unshift("Ольга");
console.log(queue);
const first = queue.shift();
console.log(queue);
const removed = queue.pop();
console.log(queue);