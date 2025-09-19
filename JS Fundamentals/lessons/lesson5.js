// M6 - Logical operators

// AND
// console.log(true && false) // All values have to be TRUE for the expression to pass

// OR
// console.log(true || false) // Any value has to be TRUE for the expression to pass
var ageIsMoreThanEighteen = false
var isUSCitizen = true
var eligibilityForDriversLicense = ageIsMoreThanEighteen || isUSCitizen
console.log("This customer is eligible for their Drivers License: " + eligibilityForDriversLicense)

// NOT
console.log(!true)
console.log(6 !== 10)