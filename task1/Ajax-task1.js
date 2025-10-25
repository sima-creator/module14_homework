const xmlString = `
    <list>
        <student>
            <name lang="en">
                <first>Ivan</first>
                <second>Ivanov</second>
            </name>
            <age>35</age>
            <prof>teacher</prof>
        </student>
        <student>
            <name lang="ru">
                <first>Петр</first>
                <second>Петров</second>
            </name>
            <age>58</age>
            <prof>driver</prof>
        </student>
    </list>
`;

const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
const students = xmlDoc.querySelectorAll('student');
const result = {
    list: Array.from(students).map(student => ({
        name: `${student.querySelector('first').textContent} ${student.querySelector('second').textContent}`,
        age: Number(student.querySelector('age').textContent),
        prof: student.querySelector('prof').textContent,
        lang: student.querySelector('name').getAttribute('lang')
    }))
}
console.log(result)