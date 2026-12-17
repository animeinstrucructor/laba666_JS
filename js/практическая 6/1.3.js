const products = [
    { id: 1, name: "Клавиатура", price: 3500, quantity: 7 },
    { id: 2, name: "Мышь", price: 1800, quantity: 3 },
    { id: 3, name: "SSD 1 TB", price: 7200, quantity: 0 },
    { id: 4, name: "Монитор", price: 18500, quantity: 2 },
];
function findProductById(products, id) {
    for (const product of products) {
        if (product.id === id) {
            return product;
        }
    }
    return null;
}
const id = Number(prompt("Введите идентификатор товара:"));
const product = findProductById(products, id);
if (product === null) {
    console.log("Товар не найден");
} else {
    console.log("Товар:", product.name);
    console.log("Цена:", product.price, "руб.");
    console.log("Остаток:", product.quantity);
    const newQuantity = Number(prompt("Введите новое количество:"));
    if (newQuantity >= 0) {
    product.quantity = newQuantity;
    console.log("Новое количество:", product.quantity);
} else {
    console.log("Количество не может быть отрицательным");
    }
}
