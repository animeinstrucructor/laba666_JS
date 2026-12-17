function isValidAge(age) {
    if (age>=0 && age<=120) {
        return true;
    }
    else {
        return false
    }
}
console.log(isValidAge(-1))
console.log(isValidAge(0))
console.log(isValidAge(18))
console.log(isValidAge(120))
console.log(isValidAge(121))