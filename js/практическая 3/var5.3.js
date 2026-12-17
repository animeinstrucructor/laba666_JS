let count =0;
let  sum=0;
let low=0;
let high=0;
let best=-1;
while (true) {
    const point = Number(
        prompt("Введите балл: . -1 — выход:")
    );
    if (point === -1) {
        break;
    }
    if (point < 0 || point > 100 || point % 1 !== 0) {
    console.log("Некорректное значение, пропускается");
    continue;
  }
  count++;
  sum+=point;
  if (point >=60) {
    low++;
  }
  if (point >=85) {
    high++;
  }
  if (point>best) {
    best=point;
  }
}
if (count > 0) {
    console.log("Количество студентов: " + count);
    console.log("Средний балл: " + sum / count);
    console.log("Студентов с результатом не менее 60: " + low);
    console.log("Студентов с результатом не менее 85: " + high);
    console.log("Лучший результат: " + best);
} else {
    console.log("Результаты не введены");
}