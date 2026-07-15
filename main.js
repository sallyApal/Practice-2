function checkNumber(num) {
    if (num > 0) {
        console.log(`${num} is positive.`);
    } else if (num < 0) {
        console.log(`${num} is negative.`);
    } else {
        console.log("The number is zero.");
    }
}


checkNumber(10);
checkNumber(-5);



function greet(hour) {
    if (hour < 12) {
        console.log("Good morning");
    } else {
        console.log("Good afternoon");
    }
}


greet(10);
greet(15);



function getGrade(score) {
    if (score >= 90) {
        console.log("Grade: A");
    } else if (score >= 80) {
        console.log("Grade: B");
    } else if (score >= 70) {
        console.log("Grade: C");
    } else {
        console.log("Grade: F");
    }
}


getGrade(95);
getGrade(73);


function checkDayType(day) {
    const formattedDay = day.trim().toLowerCase(); 
    
    if (formattedDay === "saturday" || formattedDay === "sunday") {
        console.log(`${day} is a weekend.`);
    } else if (
        formattedDay === "monday" || 
        formattedDay === "tuesday" || 
        formattedDay === "wednesday" || 
        formattedDay === "thursday" || 
        formattedDay === "friday"
    ) {
        console.log(`${day} is a weekday.`);
    } else {
        console.log("Invalid day entered.");
    }
}

checkDayType("Monday"); 
checkDayType("Saturday");