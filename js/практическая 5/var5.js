const stock = [15, 2, 0, 28, 4, 9, 0, 17];
let sum=0;
let max = stock[0];
for (let i=0;i<stock.length;i++) {
    sum+=stock[i];
    if (stock[i] > max) {
        max = stock[i];
    }
}
let quantity0 = 0; 
for (let i=0;i<stock.length;i++) {
    if (stock[i]===0) {
        quantity0++
    }
}
let quantity5 = 0; 
for (let i=0;i<stock.length;i++) {
    if (stock[i]<5) {
        quantity5++
    }
}
for (let i=0;i<stock.length;i++) {
    if(stock[i]===0) {
        stock[i]=10;
    }
}
console.log("Общее количество товара:", sum);
console.log("Максимальный остаток:", max);
console.log("Позиций с нулевым остатком:", quantity0);
console.log("Позиций с остатком менее 5:", quantity5);
console.log("Изменённый массив:", stock);