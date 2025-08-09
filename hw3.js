//1.
let number = 10;
console.log((number % 3==0 && number % 5 == 0)? "Divisible by 3 and 5":
            (number % 3==0)?"Divisible by 3 only":
            (number % 5==0)? "Divisible by 5 only":
            "Not divisible by 3 or 5");



//2.
let day = "Monday";
if(day == "Sunday" || day == "Sarturday"){
    console.log("It is a weekend");
}else{
    console.log("It is a weekday");
}


//3.
let trafficLight = "Red";

switch(trafficLight){
    case "Red":{
        console.log("Stop");
        break;
    }
    case "Green":{
        console.log("Go");
        break;
    }
    case "Yellow":{
        console.log("Slow Down");
        break;
    }
    default :{
        console.log("Invalid Color");
        break;
    }
}
           