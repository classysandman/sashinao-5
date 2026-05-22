const students = 
[
    { name: "Ana", score: 50},
    {name: "Nika", score: 80},
    { name: "Luka", score: 70}
]



function sortByScore(array) {
     const sorted = array.sort((a, b) => b.score - a.score);
    sorted.forEach((student, index) => {
        student.rank = index + 1;
    });
    return sorted;
}

console.log(sortByScore(students));