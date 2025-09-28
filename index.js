// JSON = (JavaScript Object Notation) data-interchange format 
//         Used for exchanging data between a server and a web application
//         JSON files {key:value} or [value1, value2, value3]

//         JSON.stringify() = converts a JS object to a JSON string
//         JSON.parse() = converts a JSON string to a JS object

const JsonNames = `["Spongebob", "Patrick", "Squidward", "Sandy"]`;
const JsonPerson = `{"name" : "Spongebob", "age" : 30, "isEmployed" : true, "hobbies" : ["Jellyfishing", "karate", "cooking"]}`;
const JsonPeople = `[{"name" : "Spongebob", "age" : 30, "isEmployed" : true},
                {"name" : "Patrick", "age" : 34, "isEmployed" : false},
                {"name" : "Squidward", "age" : 50, "isEmployed" : true},
                {"name" : "Sandy", "age" : 27, "isEmployed" : false}]`;

const parseData = JSON.parse(JsonNames);

console.log(parseData);


fetch("people.json")
    .then(response => response.json())
    .then(values => values.forEach(value => console.log(value.isEmployed)))
    .catch(error => console.error(error));