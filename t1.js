let name="ASHIMA"
let age=21
let salary=50000
console.log(name,typeof name)
console.log(age,typeof age)
console.log(salary,typeof salary)
let a=50
let b=100
let c=a+b
console.log(c)
let str="123"
let num=Number(str)
let digit=num*2
console.log(digit)
let home=["zoey","ashima","anjitha","ashokan","vineetha"]
console.log(home[0])
let student={
    Name:"Zoey",
    Age:1,
    DateofBirth:'1-September-2024'
}
console.log(student)
let namee="Sandra"
if(Number.isInteger(namee))
{
    console.log("The given data is an Integer.")
}
else if(typeof namee == "string")
{
    console.log("The given data is a string.")
}
else
{
    console.log("The given data is neither an Integer nor a String.")
}
let country=["Korea","America","Switzerland","Japan"]
console.log("length=",country.length)
let shower=["Shampoo","conditionar","Serum"]
shower[1]="Masque"
console.log(shower)
let alphabets={
    a:'apple',
    b:'ball',
    c:'cat'
}
console.log(Object.keys(alphabets))
let alphabet={
    d:'dog',
    e:'elephant',
    f:'frog'
}
console.log(Object.values(alphabet))