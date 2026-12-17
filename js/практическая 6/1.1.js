const user = {
    id: 1,
    name: "Алексей",
    age: 20,
    active: true,

    contacts: {
        email: "alex@example.com",
        phone: "+79990000000",
    },
};
console.log(user.name);
console.log(user.contacts.email);
user.age = 21;
user.contacts.phone = "+5262724";
user.role = "user";
console.log(user);