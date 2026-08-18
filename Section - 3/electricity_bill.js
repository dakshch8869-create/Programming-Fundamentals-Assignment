let units = 90

if (units <= 100){
    final_bill = 5 * units 
}else if(units <= 200){
    final_bill = (5 * 100) + 7*(units-100)
}else if(units > 200){
    final_bill = (5 * 100) + (7 * 100) + 10*(units-200)
}

console.log(final_bill);