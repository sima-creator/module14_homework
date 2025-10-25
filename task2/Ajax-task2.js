const jsonString = `
{
    "list": [
        {
            "name": "Petr",
            "age": "20",
            "prof": "mechanic"
        },
        {
            "name": "Vova",
            "age": "60",
            "prof": "pilot"
         }
    ]
}
`;

const obj = JSON.parse(jsonString);
const students = obj.list
const result = {
    list: students.map( student => ({
        name: student.name,
        age: Number(student.age),
        prof: student.prof
    }))
};
console.log(result)