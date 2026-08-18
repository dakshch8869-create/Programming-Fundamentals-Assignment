let age = 34
let numberOfTickets = 3

if(age < 12){
    console.log("Total : ₹",100*numberOfTickets);
}else if(age <= 59){
    console.log("Total : ₹",200*numberOfTickets);
}else if(age >= 60){
    console.log("Total : ₹",120*numberOfTickets);
}else if(age < 0){
    console.log("Please enter valid age");
}