const n = Number(
    prompt("Введите количество оценок:")
);
let sum=0;
let count=0;
let grade5=0;
let grade2=0;
let max=1;
let min=6;
for (let i =1;i<=n;i++) {
    const grade = Number(
        prompt("Введите оценку " + i + " от 2 до 5:")
    )
    if (grade<2 || grade>5 || grade%1!==0) {
        console.log("Число вне диапазона, пропускается")
        continue;
    }
    sum+=grade;
    count+=1;
    if (grade===5) {
        grade5++;
    }
    if (grade===2) {
        grade2++;
    }
    if (grade>max) {
        max=grade;
    }
    if (grade<min) {
        min=grade;
    }
}
if (count>0) {
    console.log("Средний балл: " + sum/count)
    console.log("Количество 5: " + grade5)
    console.log("Количество 2: " + grade2)
    console.log("Максимальная оценка: " + max)
    console.log("Минимальная оценка: " + min)
} else {
    console.log("Не введено ни одной корректной оценки")
}
