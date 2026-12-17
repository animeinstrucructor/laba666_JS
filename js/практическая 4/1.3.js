function calculateSubtotal(price, quantity) {
    return price * quantity;
}
function calculateDiscount(subtotal) {
    if (subtotal >= 10000) {
        return 15;
    }
    else if (subtotal >= 5000) {
        return 10;
    } else if (subtotal >= 3000) {
        return 5;
    } else {
        return 0;
    }
}
function calculateTotal(subtotal, discount) {
    return subtotal * (1 - discount / 100);
}
const subtotal = calculateSubtotal(1600, 5);
const discount = calculateDiscount(subtotal);
const total = calculateTotal(subtotal, discount);

console.log("Заказ :", subtotal, "руб., скидка:", discount + "%, итог:", total, "руб.");