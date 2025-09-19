// M4 - Objects and Arrays

// Objects
var customer = {
    firstName: 'John',
    lastName: 'Smith',
    cars: ["Volvo", "Toyota", "Tesla"]
}
customer.firstName = "Mike" // Dot notation - I prefer this one
customer['lastName'] = "Silver" // Bracket notation
console.log(`${customer.firstName} ${customer.lastName}`)

// Arrays
var car = ["Volvo", "Toyota", "Tesla"]
car[1] = "BMW"
console.log(customer.cars[0])