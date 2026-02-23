//console.log("Hello World");

var num = 10;
console.log(num);
console.log(typeof num);
num = false;
console.log(num);
console.log(typeof num);
num = "sid";
console.log(num);
console.log(typeof num);
num = null;
console.log(num);
console.log(typeof num);
num = undefined;
console.log(num);
console.log(typeof num);
const sym1= Symbol(4);
console.log(sym1);
const sym2= Symbol(4);
console.log(sym2);
console.log(sym1 === sym2); 
var a =110;
var b = 20;
var c = 30;
var linebreak = "<br>";
var sum = a + b + c;
console.log("The sum of a, b and c is: " + sum);
document.write("The sum of a, b and c is: " + sum);
document.write(linebreak);
var a=10;
var b=20;
document.write("a==b) =>");
result=(a==b);
document.write(result);
document.write(linebreak);
document.write("(a<b) =>");
result=(a<b);
document.write(result);
document.write(linebreak);
document.write("(a>b) =>");
result=(a>b);
document.write(result);
document.write(linebreak);
document.write("(a<=b) =>");
result=(a<=b);
document.write(result);
document.write(linebreak);  
document.write("(a>=b) =>");
result=(a>=b);
document.write(result);
document.write(linebreak);
var tar;
document.write("Starting the if statement"

);
for(tar=0; tar<5; tar++){
    document.write("The value of tar is: " + tar);      
    document.write(linebreak);
}
const person = {
    name: "Sid",
    age: 22,    
    city: "Mumbai"
};
console.log(person);
for (let x in person){document.write(x + ": " + person[x]);
document.write(linebreak);
    }
    