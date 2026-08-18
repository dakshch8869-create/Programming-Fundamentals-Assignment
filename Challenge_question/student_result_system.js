let studentName = "Daksh"
let rollNumber = 100
let englishMarks = 90;
let scienceMarks = 80; 
let mathMarks = 100;

let totalMarks = englishMarks + scienceMarks + mathMarks
let percentage = ((totalMarks)/300)*100

let grade = 90

console.log("-------------------------");
console.log("     STUDENT RESULT  ");
console.log("-------------------------");
console.log(``);
console.log(`Name   : ${studentName}
Roll No  : ${rollNumber}
`);
console.log(`Maths  : ${mathMarks}
Science  : ${scienceMarks}
English  : ${englishMarks}
`);
console.log(`Total  : ${totalMarks}`);
console.log(`Percentage : ${percentage}%`);
if(mathMarks >= 40 && scienceMarks >= 40 && englishMarks >= 40){
    if (grade >= 90) {
        console.log("Grade : A");
    }else if(90 < grade <= 80){
        console.log("Garde : B");
    }else if(80 < grade <= 70){
        console.log("Grade : C");
    }else if(70 < grade <= 60){
        console.log("Grade : D");
    }else{
        console.log("Grade : E");
    }
    console.log("Result : Pass");
}else{
    console.log("Result  : Fail");
}
