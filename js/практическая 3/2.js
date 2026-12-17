const n = Number(
    prompt("Введите N:")
);
let sum=0;
for(let i=0;i<=n;i++) { 
    console.log(`${i} | квадрат: ${i**2} | куб: ${i**3}`);
    sum+=i**2;  
}
console.log("Сумма квадратов:" + sum);