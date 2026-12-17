console.log(10 > 5);
console.log(10 < 5);
console.log(5 == "5");
console.log(5 === "5");
console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);
console.log("10" > 5);
const age = Number(
    prompt("Введите возраст:")
);
const isRegistered = confirm(
    "Пользователь зарегистрирован?"
);
const isBlocked = confirm(
    "Учётная запись заблокирована?"
);
const hasAccess=age>=18 &&  isRegistered && !isBlocked;
if (hasAccess) {
    alert ("Доступ разрешён");
} else {
    alert ("Доступ запрещён");
}