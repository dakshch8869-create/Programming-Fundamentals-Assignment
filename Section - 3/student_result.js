let physics = 70
let chemistry = 80
let maths = 50

let avg = (physics + chemistry + maths)/3

if(physics >= 40 && chemistry >= 40 && maths >= 40){
    console.log("Result : Pass");
    if(avg >= 75){
        console.log("Distinctive -> average :",avg);
    }else if(avg >= 60){
        console.log("First Division -> average :",avg);
    }else if(avg >=50){
        console.log("Second Division -> average :",avg);
    }else{
        console.log("average :",avg);
    }
}else{
    console.log("Result : Fail");
}