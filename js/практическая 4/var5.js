function getGrade(score) {
    if (score < 0 || score > 100) return "Некорректная оценка";
    if (score >= 90) {
        return 5;
    }
    if (score >= 75) {
        return 4;
    }
    if (score >= 60) {
         return 3;
    } else {
    return 2;
    }
};
const canTakeExam = (attendance, practicalsCompleted, hasDebt) => {
    return attendance >= 75 && practicalsCompleted && !hasDebt;
};
function getStudentResult(score, attendance, practicalsDone, hasDebt) {
    const grade = getGrade(score);
    const allowed = canTakeExam(attendance, practicalsDone, hasDebt);
    if (allowed) {
        return "Оценка: " + grade + ", допущен к экзамену";
    }
    return "Оценка: " + grade + ", не допущен к экзамену";
}
const student = { score: 82, attendance: 80, practicalsDone: true, hasDebt: false };
console.log(getStudentResult(student.score, student.attendance, student.practicalsDone, student.hasDebt));