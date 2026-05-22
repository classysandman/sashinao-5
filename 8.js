const user = [
    {id: 1, name: "Ana", age:25},
    {id: 2, name: "Nika", age:30},
    {id:3, name: "Luka", age:22}
];

function arrayToObject(array) {
    return array.reduce((sum, item) => {
        sum[item.id] = item;
        return sum;
    }, {});
}

console.log(arrayToObject(user));