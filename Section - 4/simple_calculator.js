let first_number = 23
let second_number = 56
let operator = "%"

switch(operator){
    case "+":
        console.log(`sum is : ${first_number+second_number}`);
        break;

    case "-":
        console.log(first_number-second_number);
        break;

    case "*":
        console.log(first_number*second_number);
        break;

    case "/":
        division = first_number/second_number
        if(division != Infinity){
            console.log(division);
        }else{
            console.log("Division by zero is not allowed");
        }
        break;

    case "%":
        let remainder = first_number%second_number
        if(Number.isNaN(remainder)){
            console.log("Division by zero is not allowed");
        }else{
            console.log(remainder);
        }
        break;
}