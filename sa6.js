const users =
[
    {name: "Ana", department: "HR", salary: 2000},
    {name: "Nika", department: "IT", salary: 5000},
    {name: "Luka", department: "IT", salary:3500},
    {name: "Mariam", department: "HR", salary: 3000}
];


function groupByDepartment(arr) {
    const result = arr.reduce((acc, user) => {
        if (!acc[user.department]) {
            acc[user.department] = [];
        }
        acc[user.department].push(user);
        return acc;
    }, {});

    for (let dept in result) {
        result[dept].sort((a, b) => b.salary - a.salary);
    }

    return result;
}

console.log(groupByDepartment(users));