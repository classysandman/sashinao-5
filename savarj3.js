const movies = [
    {title: "Up", year: 2009},
    {title: "The Lord of the Rings", year: 2001},
    {title: "The Assassination of Jesse James by the Coward Robert Ford", year: 2007},
    {title: "There will be blood", year: 2007},
    {title: "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb", year: 1964}
]


function getLongestTitle(array) {
    let longest = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i].title.length > longest.title.length) {
            longest = array[i];
        }
    }
    return longest;
}

console.log(getLongestTitle(movies));