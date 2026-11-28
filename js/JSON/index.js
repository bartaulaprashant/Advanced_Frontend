//json are javascript object notations. they are used to store and exchange data in a structured format.Jsons are essentially strings representation of objects or arrays. they are often used when working with APIs and web services.Json files are typically structured in key- value pair or [value1, value2, value3] format. or a list of objects. [{}, {}, {}]

//Json.stringify() converts a JavaScript object or value to a JSON string. It can take two optional parameters: a replacer function or array, and a space value for indentation.
//Json.parse() converts a JSON string to a JavaScript object. It can throw an error if the string is not valid JSON.

//json arrays 
// const names= ["John", "Jane", "Doe"];
// //json objects
// const person = {
//     name: "John",
//     age: 30,
//     city: "New York"
// };
// //json object with array
// const personWithHobbies = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     hobbies: ["reading", "gaming", "hiking"]
// };
// //json object with nested objects
// const personWithAddress = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     address: {
//         street: "123 Main St",
//         city: "New York",
//         state: "NY"
//     }
// };
// //json array of objects
// const people = [
//     {
//         name: "John",
//         age: 30,
//         city: "New York"
//     },
//     {
//         name: "Jane",
//         age: 25,
//         city: "Los Angeles"
//     },
//     {
//         name: "Doe",
//         age: 35,
//         city: "Chicago"
//     }
// ];

// //json stringify example
// const jsonString = JSON.stringify(names, null, 2); // The second parameter is a replacer (null means no replacer), and the third parameter is for indentation (2 spaces here, used for pretty printing).
// console.log(names, typeof names);//object(because in js arrays are special kind of objects)
// console.log(jsonString, typeof jsonString);//Json string

// const jsonString2 = JSON.stringify(personWithHobbies, null, 2);
// console.log(jsonString2, typeof jsonString2);//Json string


// //json parse example 
// const inJsonString=`["John" ,"Jane", "Doe"]`;
// const parsedNames = JSON.parse(inJsonString);
// console.log(parsedNames, typeof parsedNames); // ["John", "Jane", "Doe"] object


//in fetch - fetch returns a promise
//we could use this code in browser console to fetch a json file from the server(local or remote).
fetch("persons.json").then(res=>{
    //res is the response object returned by the fetch API. It contains information about the response, such as status, headers, and body.It includes the .json method to parse the fetch api response. they are different that parse method of JSON object.It also then returns a promise that resolves to the JSON data.as shown below.
    res.json().then(data=>{//res.json() returns a promise that resolves to the JSON data
        console.log(data);
    })
})
