const long = Number(
    prompt("Введите длину поездки:")
);
if (long>25) {
    console.log("Междугородная");
} else if (long>=11) {
    console.log("Дальняя");
} else if (long>=4) {
    console.log("Средняя");
} else {
    console.log("Короткая");
}
const night = confirm (
    "Поездка проходит ночью?"
)
const child = confirm (
    "Нужно детское кресло?"
)
let total = 100+long*25
if (night) {
    total=total*1.2
}
if (child) {
    total=total+150
}
const tariff = prompt( "Введите тариф: economy, comfort или business"
);
let coef;
switch (tariff) {
    case ("economy"):
    coef=1;
    break;
    case("comfort"):
    coef=1.35;
    break;
    case("business"):
    coef=1.8
    break;
    default:
        alert("Такого тарифа нет")
}
const finalCost=total*coef;
console.log("Итоговая цена: " + finalCost + "руб.");