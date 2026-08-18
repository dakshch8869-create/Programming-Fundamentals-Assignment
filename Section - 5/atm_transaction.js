let balance = 20000
let withdrawAmount = 34

if(withdrawAmount === 0){
    console.log("Withdrawal amount must be greater than 0.");
}else if(withdrawAmount > balance){
    console.log("Withdrawal amount must not be greater than the balance.");
}else{
    console.log("Withdrawal successful");
    console.log("Remaining balance :" , balance-withdrawAmount);
}