let student_percentage = 80;

if (student_percentage >= 90 && student_percentage <= 100) {
    console.log("Grade : A");
} else if (student_percentage >= 80 && student_percentage <= 89) {
    console.log("Grade : B");
} else if (student_percentage >= 70 && student_percentage <= 79) {
    console.log("Grade : C");
} else if (student_percentage >= 60 && student_percentage <= 69) {
    console.log("Grade : D");
} else if (student_percentage >= 40 && student_percentage <= 59) {
    console.log("Grade : E");
} else if (student_percentage >= 0 && student_percentage < 40) {
    console.log("Grade : F");
} else {
    console.log("Invalid percentage");
}