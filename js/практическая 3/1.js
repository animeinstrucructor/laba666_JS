const n = Number(
    prompt("Введите N:")
);
if (n<1) {
    alert(Ошибка)
}
for (let i=0;i<=n;i++) {
    console.log(i);
}
for (let i=0;i<=n;i++) {
    if(i%2===0) {
        console.log(i)
    }
}
for (let i=n;i>=1;i--) {
    console.log(i);
}