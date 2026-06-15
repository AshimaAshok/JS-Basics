let student=
{
    name:"AshimaAshok",
    age:21,
    course:"AI&DS"
}
console.log("---Looping through student properties---")
for(let key in student)
{
    console.log('${name}:${student[name]}')
}