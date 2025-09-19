// M7 - Conditional statement

// if(condition) {
//     // execute code
// } else {
//     // execute code
// }

// If the hour is between 6 and 12, print "Good Morning"
// If the hour is between 12 and 18, print "Good Afternoon"
// Else, print "Good Evening"
var hour = 6
if(hour >= 6 && hour < 12) {
    console.log("Good Morning")
} else if (hour >= 12 && hour < 18) {
    console.log("Good Afternoon")
} else {
    console.log("Good Evening")
}

var ageIsMoreThanEighteen = true
var isUSCitizen = false

if(ageIsMoreThanEighteen || isUSCitizen) {
    console.log("This customer is eligible for their Drivers License")
} else {
    console.log("This customer is not eligible for their Drivers License")
}