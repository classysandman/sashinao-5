const person = [
    { name: "Ana", age: 25, dept: "HR"},
    {name: "Nika", age: 30, dept: "IT"},
    { name: "Luka", age: 22, dept: "IT"}
]

function avgAgeByDepartment(array) {
    const depts = array.reduce((sum, person) => {
        if (!sum[person.dept]) {
            sum[person.dept] = { totalAge: 0, count: 0 };
        }
        sum[person.dept].totalAge += person.age;
        sum[person.dept].count++;
        return sum;
    }, {});

    const result = {};
    for (let dept in depts) {
        result[dept] = depts[dept].totalAge / depts[dept].count;
    }

    return result;
}

console.log(avgAgeByDepartment(person));