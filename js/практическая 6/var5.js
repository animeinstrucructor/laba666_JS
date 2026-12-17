const students = [
    {
        id: 1,
        name: "Иван Петров",
        group: "5981",
        grades: [5, 4, 4, 3]
    },
    {
        id: 2,
        name: "Анна Смирнова",
        group: "5981",
        grades: [5, 5, 4, 5]
    }
];
function showStudents() {
    for (const student of students) {
        console.log(student);
    }
}
function findStudentById(id) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].id === id) {
            return students[i];
        }
    }
    return null;
}
function addStudent() {
    const name = prompt("Имя студента:");
    const group = prompt("Группа:");
    students.push({
        id: students.length + 1,
        name: name,
        group: group,
        grades: []
    });
}
function addGrade() {
    const id = Number(prompt("ID студента:"));
    const student = findStudentById(id);
    if (student === null) {
        console.log("Студент не найден");
        return;
    }
    const grade = Number(prompt("Оценка от 2 до 5:"));
    if (grade >= 2 && grade <= 5) {
        student.grades.push(grade);
    } else {
        console.log("Введите оценку от 2 до 5");
    }
}
function calculateAverageGrade(student) {
    let sum = 0;
    for (const grade of student.grades) {
        sum++;
    }
    return sum / student.grades.length;
}
function showStudentStatistics() {
    let bestStudent = students[0];
    let bestAvg = calculateAverageGrade(bestStudent);
    let count = 0;
    for (const student of students) {
        const average = calculateAverageGrade(student);
        if (average > bestAvg) {
            bestAvg = average;
            bestStudent = student;
        }
        if (average >= 4) {
            count++;
        }
    }
    console.log("Студент с наибольшим средним баллом:", bestStudent.name);
    console.log("Количество студентов со средним баллом не ниже 4:", count);
}