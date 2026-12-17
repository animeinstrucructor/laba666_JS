let testScore;
do {
  testScore = Number(prompt("Введите результат теста от 0 до 100:"));
} while (!Number.isInteger(testScore) || testScore < 0 || testScore > 100);

if (testScore >= 60) {
  console.log("Зачтено");
} else {
  console.log("Не зачтено");
}