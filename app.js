console.log("Hello World");
alert("Hello World");
console.log("This is my java-script task");
alert("This is my java-script task"); // this is a basic output display

var fname= "I am Abdul Kareem";
console.log(fname);  
alert ("I am Abdul Kareem"); // string variables

var addition= 12 + 13;
console.log (addition);
alert (12 + 13);  // variables/numbers

var myFirstName="Kareem";
console.log (myFirstName);  
alert("Kareem"); 

var _myFirstName="Khas";
console.log(_myFirstName);  
alert("Khas"); 

var ab123=80;
console.log (ab123);  
alert(80); 

var $app="WEB DEVELOPMENT"
console.log ($app); 
alert("WEB DEVELOPMENT"); 

var website_developer="SMIT";
console.log (website_developer); 
alert("SMIT"); // these are legal variable..

// IILEGAL Variables :
// 1: variable ke start me number likna illegal hota ha.
// 2: variable me symbol use karna bhi illegal hota ha lekin $ aur _ ke ilawa.
// for example:
// var 324ab=80    this is a ilegal variable because it starts with number. 
// var Myname="Kareem" this is also a illegal variable because it starts with capital letter.
// var website developer="SMIT" this is a illegal variable .
// 


// Math Expressions : familiar operators
var ab= 250;
var bc= 150;
var abc=ab + bc 
console.log(abc);

var ab = 20;
var bc = 100;
var abc= ab - bc 
console.log(abc); 

var ab=10;
var bc=50;
var abc= ab * bc
console.log(abc);

var popularNumber1= 500;
var popularNumber2=5;
var popularNumber12=popularNumber1 / popularNumber2
console.log(popularNumber12);

// Math Expressions : Unfamiliar operators
// Pre/Post increment & decrement operators:
var num=10;
 ++num; // prefix 
// num++; // postfix
 console.log(num); 

 var num=10;
 // num=num-1; //9
 // num-=1; //9 short hand way 
 //--num; //prefix 
// num--; // postfix
  console.log(num--);// this is example of postfix

// Modulas operator :
var x=12;
var y=3;
var xy= x % y;
console.log (xy)
alert (xy)

var z= 45;
var y=3;
var zy= y % z;
alert(zy) // reminder 3

// Concatenating text strings :
var firstName= "Abdul"; 
var lastName= " Kareem Khas ";
// using + operator
var fullName=firstName +  ""  + lastName;
alert (fullName);

// Prompt :
var name= prompt ("Which is your favourite color");
console.log (name);
alert (name);

// If statements :
var x=15;
if (x > 10) {
  console.log ("x is Greater");
  alert ("x is Greater");
}

var x=15;
var y=15;
if (x==y) {
  console.log ("true");
  alert(true)
} 

// Comparison operators :
var a=5;
var b="5";
console.log (a==b); // it shows true because both numbers value and data type are equal.

 var a=5;
 var b="5";
 console.log (5==='5'); // it shows  false. because both numbers value are equal,but there data type is change.

 // if...else and else if statements :
 var per=prompt("Enter your marks");

 if (per>= 80 && per <= 100) {
  alert("Grade A-1"); 
 }else if(per>=60 && per<80) {
  Alert("your Grade is B ");
 } else if(per>= 40 && per<60) {
  alert("your Grade is C ");
 }else if (per < 40) {
  alert("You have failed ");
 }else {
  alert ("Please Enter valid perentage");
 } 
 
 // Simple calculator :
 var num1=+prompt("Enter first number");
 var num2=+prompt("Enter second number");
 var operator=prompt("Enter operator(+,-,*,/)");

 var result;

 if (operator==="+") {
  result=num1+num2;
 } else if (operator==="-") {
  result=num1-num2;
 }
 else if (operator==="*") {
  result=num1*num2;
 }
 else if (operator==="/") {
  result=num1/num2;
 }
 else {
  result="invalid-operator";
 }

 alert ("result" + result);



