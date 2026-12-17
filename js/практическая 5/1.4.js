const values = [15, 8, 21, 4, 16, 9, 30, 7];
function calculateSum(values) {
    let sum = 0;
    for (let i = 0; i < values.length; i++) {
        sum += values[i];
    }
    return sum;
}
function findMin(values) {
    let min = values[0];
    for (const value of values) {
        if (value < min) {
            min = value;
        }
    }
    return min;
}
function findMax(values) {
    let max = values[0];
    for (const value of values) {
        if (value > max) {
            max = value;
        }
    }
    return max;
}
const sum = calculateSum(values);
const average = sum / values.length;
let evenCount = 0;
let b10 = 0;
for (const value of values) {
    if (value % 2 === 0) {
        evenCount++;
    }
    if (value > 10) {
        b10++;
    }
}
console.log("Сумма:", sum);
console.log("Среднее арифметическое:", average);
console.log("Минимальное значение:", findMin(values));
console.log("Максимальное значение:", findMax(values));
console.log("Количество чётных элементов:", evenCount);
console.log("Количество элементов больше 10:", b10);
