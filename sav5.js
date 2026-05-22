const cement = [
    { id: 1, comment: "Hello world" },
    { id: 2, comment: "This is great!" },
    { id: 3, comment: "" }
];

function countWords(array) {
    return array.reduce((sum, item) => {
        if (item.comment === "") return sum;
        return sum + item.comment.split(" ").length;
    }, 0);
}

console.log(countWords(cement));