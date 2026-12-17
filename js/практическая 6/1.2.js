const products = [
    { id: 1, name: "Клавиатура", price: 3500, quantity: 7 },
    { id: 2, name: "Мышь", price: 1800, quantity: 3 },
    { id: 3, name: "SSD 1 TB", price: 7200, quantity: 0 },
    { id: 4, name: "Монитор", price: 18500, quantity: 2 },
];

let count0 = 0;
let b5000 = 0;
let total = 0;

for (const product of products) {
    console.log(product.name, "-", product.price, "руб.");
    if (product.quantity === 0) {
        count0++;
    }
}
for (const product of products) {
    if (product.price > 5000) {
        b5000++;
    }
    total += product.price * product.quantity;
}

console.log("Товаров с нулевым остатком:", count0);
console.log("Товаров дороже 5000 руб:", b5000);
console.log("Общая стоимость товаров на складе:", total, "руб.");
