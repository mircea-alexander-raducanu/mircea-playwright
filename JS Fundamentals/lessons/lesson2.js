// M3 - Concatenation and Interpolation
var price = 100
var itemName = "table"
var messageToPrint = "The price for your "+itemName+" is "+price+" USD" // Concatenation
var messageToPrint2 = `The price for your ${itemName} is ${price} dollars` // Interpolation - I prefer this one
console.log(messageToPrint2)
