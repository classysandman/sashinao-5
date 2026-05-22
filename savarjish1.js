function deleteProperty(object, property) {
    delete object[property];
    return object;
}


const person = {name: "Giorgi", lName : "Giorgadze"};

console.log(deleteProperty(person, "lName"))

