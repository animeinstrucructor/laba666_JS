const addVat = value => value * 1.2;
const applyDiscount = value => value * 0.9;
function transformPrice(price, operation) {
    return operation(price);
}
const priceWithVat = transformPrice(1000, addVat);
const priceWithDiscount = transformPrice(1000, applyDiscount);
console.log("Цена с НДС:", priceWithVat);
console.log("Цена со скидкой:", priceWithDiscount);
