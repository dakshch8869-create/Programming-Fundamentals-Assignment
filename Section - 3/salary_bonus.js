let salary = 20000
let years_of_experience = 5.6

if(years_of_experience >= 10){
    bonus = 20
    final_salary = salary + (salary*bonus)/100
}else if(years_of_experience >= 5){
    bonus = 10
    final_salary = salary + (salary*bonus)/100
}
else if(years_of_experience >= 2){
    bonus = 5
    final_salary = salary + (salary*bonus)/100
}
else if(years_of_experience < 2){
    bonus = 0
    final_salary = salary + (salary*bonus)/100
}

console.log("Original salary :" ,salary);
console.log("Bonus :" , bonus);
console.log("Final salary :" , final_salary);