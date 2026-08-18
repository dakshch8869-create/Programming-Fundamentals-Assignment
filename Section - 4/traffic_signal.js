let signal = "red"

switch(signal){
    case "red":
        console.log("red  → Stop ");
        break;
    case "yellow": 
        console.log("yellow → Wait");   
    case "green":
        console.log("green  → Go");
        default:
            console.log("Ivalid signal");
}